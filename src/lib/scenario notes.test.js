import assert from "node:assert/strict";
import { test } from "node:test";
import { NOTES_MAX, readNotes, writeNotes } from "./scenario-notes.js";

const makeStorage = () => {
  const data = new Map();

  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
  };
};

test("a fresh browser has no notes", () => {
  assert.equal(readNotes(makeStorage()), "");
});

test("notes round-trip through storage", () => {
  const storage = makeStorage();

  writeNotes("Check the rate", storage);
  assert.equal(readNotes(storage), "Check the rate");
});

test("notes longer than the limit are cut when saved and when read", () => {
  const storage = makeStorage();

  writeNotes("a".repeat(NOTES_MAX + 50), storage);
  assert.equal(readNotes(storage).length, NOTES_MAX);

  storage.setItem("flowforge-scenario-notes", "b".repeat(NOTES_MAX + 300));
  assert.equal(readNotes(storage).length, NOTES_MAX);
});

test("blocked or missing storage never throws", () => {
  const broken = {
    getItem: () => {
      throw new Error("blocked");
    },
    setItem: () => {
      throw new Error("blocked");
    },
  };

  assert.equal(readNotes(broken), "");
  assert.doesNotThrow(() => writeNotes("x", broken));
  assert.equal(readNotes(null), "");
  assert.doesNotThrow(() => writeNotes("x", null));
});

test("a browser that blocks localStorage itself does not crash", () => {
  const hadWindow = "window" in globalThis;
  const previous = globalThis.window;

  globalThis.window = {
    get localStorage() {
      throw new Error("blocked");
    },
  };

  try {
    assert.equal(readNotes(), "");
    assert.doesNotThrow(() => writeNotes("x"));
  } finally {
    if (hadWindow) globalThis.window = previous;
    else delete globalThis.window;
  }
});
