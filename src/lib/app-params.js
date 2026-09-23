const appParams = {
  appId: import.meta.env.VITE_APP_ID || "",
  token: import.meta.env.VITE_APP_TOKEN || null,
};

export { appParams };
export default appParams;