const SESSION_KEY = "flowforge.signedIn";

const defaultStorage = () =>
  typeof window === "undefined" ? null : window.sessionStorage;

// Storage can throw (private mode, blocked cookies), so every access is guarded.
export function readSignedIn(storage = defaultStorage()) {
  try {
    return storage?.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function writeSignedIn(signedIn, storage = defaultStorage()) {
  try {
    if (signedIn) storage?.setItem(SESSION_KEY, "1");
    else storage?.removeItem(SESSION_KEY);
  } catch {
    // Keeping the session is best effort only.
  }
}
