const SESSION_KEY = "flowforge.signedIn";
const USER_KEY = "flowforge.user";

// Just reading window.sessionStorage can throw when storage is blocked, and
// a default parameter runs outside the try/catch blocks below, so the lookup
// is guarded here.
function defaultStorage() {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

// Storage can throw (private mode, blocked cookies), so every access is guarded.
export function readSignedIn(storage = defaultStorage()) {
  try {
    return storage?.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function userFromEmail(email) {
  const address = String(email ?? "").trim();
  const local = address.split("@")[0];
  const name = local
    .split(/[._\-+\s]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");

  return { email: address, name: name || address };
}

export function readUser(storage = defaultStorage()) {
  try {
    const user = JSON.parse(storage?.getItem(USER_KEY) ?? "null");

    return typeof user?.name === "string" && user.name ? user : null;
  } catch {
    return null;
  }
}

export function writeUser(user, storage = defaultStorage()) {
  try {
    if (user) storage?.setItem(USER_KEY, JSON.stringify(user));
    else storage?.removeItem(USER_KEY);
  } catch {
    // Keeping the session is best effort only.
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
