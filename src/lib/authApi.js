import { userFromEmail } from "./authSession.js";

export const MIN_PASSWORD_LENGTH = 8;

export async function signIn({ email, password }) {
  if (!String(email ?? "").trim() || !password) {
    throw new Error("Enter your email and password.");
  }

  if (String(password).length < MIN_PASSWORD_LENGTH) {
    throw new Error(
      `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`,
    );
  }

  if (import.meta.env.DEV) {
    console.warn(
      "authApi.signIn is a mock: credentials are not checked against an account.",
    );
  }

  await new Promise((resolve) => setTimeout(resolve, 500));

  return { success: true, user: userFromEmail(email) };
}

export async function register({ email, password }) {
  if (!String(email ?? "").trim() || !password) {
    throw new Error("Enter your email and password.");
  }

  if (String(password).length < MIN_PASSWORD_LENGTH) {
    throw new Error(
      `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`,
    );
  }

  if (import.meta.env.DEV) {
    console.warn(
      "authApi.register is a mock: no account was created.",
    );
  }

  await new Promise((resolve) => setTimeout(resolve, 500));

  return { success: true, user: userFromEmail(email) };
}

export async function requestPasswordReset(email) {
  if (!String(email ?? "").trim()) {
    throw new Error("An email address is required.");
  }

  if (import.meta.env.DEV) {
    console.warn(
      "authApi.requestPasswordReset is a mock: no request was sent and no email was delivered.",
    );
  }

  await new Promise((resolve) => setTimeout(resolve, 700));

  // Dev only: with no email service, expose the link a real email would contain.
  if (import.meta.env.DEV) {
    const devResetLink = "/reset-password?token=demo";

    console.info(`authApi.requestPasswordReset dev link: ${devResetLink}`);

    return { success: true, devResetLink };
  }

  return { success: true };
}

export async function resetPassword({ resetToken, newPassword }) {
  if (!resetToken || !newPassword) {
    throw new Error("A reset token and new password are required.");
  }

  if (String(newPassword).length < MIN_PASSWORD_LENGTH) {
    throw new Error(
      `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`,
    );
  }

  if (import.meta.env.DEV) {
    console.warn(
      "authApi.resetPassword is a mock: no request was sent and no password was changed.",
    );
  }

  return { success: true, message: "Mock password reset completed." };
}
