import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { countryFromCoords, localeForCountry } from "./geo-locale.js";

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
