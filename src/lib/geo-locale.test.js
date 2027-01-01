import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import {
  countryFromCoords,
  describePositionError,
  getPosition,
  localeForCountry,
  roundedCoords,
} from "./geo-locale.js";

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

test("Sweden gets Swedish and kronor", () => {
  assert.deepEqual(localeForCountry("SE"), { language: "sv", currency: "SEK" });
});

test("euro countries get euros, including Bulgaria", () => {
  assert.deepEqual(localeForCountry("DE"), { language: "en", currency: "EUR" });
  assert.deepEqual(localeForCountry("BG"), { language: "en", currency: "EUR" });
});

test("everywhere else gets US dollars", () => {
  assert.deepEqual(localeForCountry("US"), { language: "en", currency: "USD" });
  assert.deepEqual(localeForCountry(undefined), {
    language: "en",
    currency: "USD",
  });
});

test("the lookup sends only two decimals and returns the country", async () => {
  let requested = "";
  globalThis.fetch = async (url) => {
    requested = url;
    return { ok: true, json: async () => ({ countryCode: "se" }) };
  };

  assert.equal(await countryFromCoords(59.329323, 18.068581), "SE");
  assert.match(requested, /latitude=59\.33&longitude=18\.07/);
});

test("a failed or odd answer gives null", async () => {
  globalThis.fetch = async () => ({ ok: false });
  assert.equal(await countryFromCoords(1, 2), null);

  globalThis.fetch = async () => ({
    ok: true,
    json: async () => ({ countryCode: "<script>" }),
  });
  assert.equal(await countryFromCoords(1, 2), null);

  globalThis.fetch = async () => {
    throw new Error("offline");
  };
  assert.equal(await countryFromCoords(1, 2), null);
});

test("coordinates are rounded to about 1 km", () => {
  assert.deepEqual(
    roundedCoords({ latitude: 59.329323, longitude: 18.068581 }),
    { latitude: 59.33, longitude: 18.07 },
  );
});

test("a PositionError gives its code, message and advice", () => {
  const denied = { code: 1, message: "User denied Geolocation" };
  const english = describePositionError(denied);
  assert.equal(english.code, 1);
  assert.equal(english.message, "User denied Geolocation");
  assert.match(english.help, /blocked/);
  assert.match(describePositionError(denied, "sv").help, /blockerad/);
});

test("an unknown error gives no code or advice", () => {
  assert.deepEqual(describePositionError(undefined), {
    code: undefined,
    message: undefined,
    help: undefined,
  });
});

test("getPosition uses getCurrentPosition(success, fail)", async (t) => {
  const geolocation = { getCurrentPosition: null };
  const original = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  Object.defineProperty(globalThis, "navigator", {
    value: { geolocation },
    configurable: true,
  });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, "navigator", original);
    else delete globalThis.navigator;
  });

  const position = { coords: { latitude: 59.33, longitude: 18.07 } };
  geolocation.getCurrentPosition = (success) => success(position);
  assert.equal(await getPosition(), position);

  geolocation.getCurrentPosition = (_, fail) => fail({ code: 3 });
  await assert.rejects(getPosition(), (error) => error.code === 3);
});
