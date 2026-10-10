// Values prefixed with VITE_ are bundled into the browser build and visible to
// every visitor. Never put a real secret in VITE_APP_TOKEN.
const appId = import.meta.env.VITE_APP_ID || "";

if (import.meta.env.DEV && (!appId || appId === "your-app-id")) {
  console.warn(
    "VITE_APP_ID is not set. Copy .env.example to .env and set your app id; sign-in and consent requests will fail until then.",
  );
}

export const appParams = {
  appId,
  token: import.meta.env.VITE_APP_TOKEN || null,
};
