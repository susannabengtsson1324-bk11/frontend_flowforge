const NOTES_KEY = "flowforge-scenario-notes";

export const NOTES_MAX = 500;

// A stored value is cut to NOTES_MAX, in case it was saved with a higher limit
// or changed by hand, so the counter in the sidebar never shows 800 / 500.
export function readNotes(storage = defaultStorage()) {
  try {
    return String(storage?.getItem(NOTES_KEY) ?? "").slice(0, NOTES_MAX);
  } catch {
    return "";
  }
}

export function writeNotes(notes, storage = defaultStorage()) {
  try {
    storage?.setItem(NOTES_KEY, String(notes ?? "").slice(0, NOTES_MAX));
  } catch {
    // Storage unavailable (private mode or quota); notes stay in memory.
  }
}

// Just reading window.localStorage can throw when storage is blocked, and a
// default parameter runs outside the try/catch blocks above.
function defaultStorage() {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}
