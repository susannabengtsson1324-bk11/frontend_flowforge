const NOTES_KEY = "flowforge-scenario-notes";

export const NOTES_MAX = 500;

export function readNotes() {
  try {
    return localStorage.getItem(NOTES_KEY) ?? "";
  } catch {
    return "";
  }
}

export function writeNotes(notes) {
  try {
    localStorage.setItem(NOTES_KEY, notes);
  } catch {
    // Storage unavailable (private mode or quota); notes stay in memory.
  }
}
