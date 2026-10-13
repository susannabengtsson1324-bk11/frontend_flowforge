// Shared by the login page and any page that resumes a flow after sign-in.
// Keep redirect validation here.

// Query params that must not be carried into the redirect target.
const STRIPPED_PARAMS = ["access_token", "from_url"];

// Sending a signed-in visitor back to one of these would only show the
// sign-in screens again.
const AUTH_PATHS = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];

export function safeReturnTo(location = window.location) {
  const raw = new URLSearchParams(location.search).get("returnTo");
  if (!raw) return "/";

  try {
    const url = new URL(raw, location.origin);

    if (url.origin !== location.origin) return "/";
    if (AUTH_PATHS.includes(url.pathname)) return "/";

    for (const param of STRIPPED_PARAMS) {
      url.searchParams.delete(param);
    }

    const path = url.pathname + url.search;

    // Require a same-origin absolute path, not a protocol-relative URL.
    if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) {
      return "/";
    }

    return path;
  } catch {
    return "/";
  }
}
