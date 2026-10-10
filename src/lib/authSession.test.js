import assert from "node:assert/strict";
import { test } from "node:test";
import { readSignedIn, writeSignedIn } from "./authSession.js";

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
