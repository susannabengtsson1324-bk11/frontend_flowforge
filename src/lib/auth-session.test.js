import assert from "node:assert/strict";
import { test } from "node:test";
import {
  readSignedIn,
  readUser,
  userFromEmail,
  writeSignedIn,
  writeUser,
} from "./auth-session.js";

const makeStorage = () => {
  const data = new Map();

  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
  };
};

test("a fresh session is signed out", () => {
  assert.equal(readSignedIn(makeStorage()), false);
});

test("writeSignedIn(true) persists and false clears", () => {
  const storage = makeStorage();

  writeSignedIn(true, storage);
  assert.equal(readSignedIn(storage), true);

  writeSignedIn(false, storage);
  assert.equal(readSignedIn(storage), false);
});

test("storage that throws is treated as signed out", () => {
  const broken = {
    getItem: () => {
      throw new Error("blocked");
    },
    setItem: () => {
      throw new Error("blocked");
    },
    removeItem: () => {
      throw new Error("blocked");
    },
  };

  assert.equal(readSignedIn(broken), false);
  assert.doesNotThrow(() => writeSignedIn(true, broken));
  assert.doesNotThrow(() => writeSignedIn(false, broken));
});

test("missing storage is treated as signed out", () => {
  assert.equal(readSignedIn(null), false);
  assert.doesNotThrow(() => writeSignedIn(true, null));
});

test("a browser that blocks sessionStorage itself does not crash", () => {
  // Reading window.sessionStorage throws in some private modes. The default
  // storage lookup must catch that, so these calls use no argument.
  const hadWindow = "window" in globalThis;
  const previous = globalThis.window;

  globalThis.window = {
    get sessionStorage() {
      throw new Error("blocked");
    },
  };

  try {
    assert.equal(readSignedIn(), false);
    assert.equal(readUser(), null);
    assert.doesNotThrow(() => writeSignedIn(true));
    assert.doesNotThrow(() => writeUser({ name: "A" }));
  } finally {
    if (hadWindow) globalThis.window = previous;
    else delete globalThis.window;
  }
});

test("userFromEmail derives a display name from the email", () => {
  assert.deepEqual(userFromEmail(" susan.bengtsson@example.com "), {
    email: "susan.bengtsson@example.com",
    name: "Susan Bengtsson",
  });
  assert.equal(userFromEmail("anna@example.com").name, "Anna");
});

test("user round-trips through storage and clears with null", () => {
  const storage = makeStorage();
  const user = { email: "a@b.se", name: "A" };

  assert.equal(readUser(storage), null);
  writeUser(user, storage);
  assert.deepEqual(readUser(storage), user);
  writeUser(null, storage);
  assert.equal(readUser(storage), null);
});

test("corrupt or unavailable user storage reads as no user", () => {
  const corrupt = makeStorage();
  corrupt.setItem("flowforge.user", "{not json");

  assert.equal(readUser(corrupt), null);
  assert.equal(readUser(null), null);
  assert.doesNotThrow(() => writeUser({ name: "A" }, null));
});
