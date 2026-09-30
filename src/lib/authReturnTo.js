// Shared by auth pages (Login, Register, and pages that resume a flow after
// sign-in, such as the MCP OAuth consent page). Keep redirect validation here.

export function safeReturnTo() {
  const raw = new URLSearchParams(window.location.search).get("returnTo");
  if (!raw) return "/";

  try {
    const url = new URL(raw, window.location.origin);

    if (url.origin !== window.location.origin) return "/";

    // Strip bootstrap parameters that app-params.js may read from the URL.
    for (const param of [
      "access_token",
      "clear_access_token",
      "app_id",
      "app_base_url",
      "functions_version",
      "from_url",
    ]) {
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