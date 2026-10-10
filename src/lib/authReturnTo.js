// Shared by the login page and any page that resumes a flow after sign-in.
// Keep redirect validation here.

// Query params that must not be carried into the redirect target.
// from_url is still added by the OAuth consent page.
const STRIPPED_PARAMS = ["access_token", "from_url"];

export function safeReturnTo(location = window.location) {
  const raw = new URLSearchParams(location.search).get("returnTo");
  if (!raw) return "/";

  try {
    const url = new URL(raw, location.origin);

    if (url.origin !== location.origin) return "/";

    for (const param of STRIPPED_PARAMS) {
      url.searchParams.delete(param);
    }

    const path = url.pathname + url.search;

    // Require a same-origin absolute path, not a protocol-relative URL.
    if (
      !path.startsWith("/") ||
      path.startsWith("//") ||
      path.includes("\\")
    ) {
      return "/";
    }

    return path;
  } catch {
    return "/";
  }
}
