const appParams = {
  appId: import.meta.env.VITE_APP_ID || "",
  token: import.meta.env.VITE_APP_TOKEN || null,
  functionsVersion: import.meta.env.VITE_FUNCTIONS_VERSION || undefined,
  appBaseUrl: import.meta.env.VITE_APP_BASE_URL || undefined,
};

export { appParams };
export default appParams;