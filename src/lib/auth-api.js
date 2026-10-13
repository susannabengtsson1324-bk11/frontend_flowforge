import { userFromEmail } from "./auth-session.js";

export const MIN_PASSWORD_LENGTH = 8;

export const isPasswordLongEnough = (password) =>
  String(password ?? "").length >= MIN_PASSWORD_LENGTH;

// Used by the register and reset-password forms, so the rules live in one
// place. Returns "tooShort", "mismatch" or null when the password is fine.
export function checkNewPassword(password, confirmPassword) {
  if (!isPasswordLongEnough(password)) return "tooShort";
  if (password !== confirmPassword) return "mismatch";
  return null;
}

// Messages shown to the visitor. Every function takes an optional
// `language` ("en" | "sv") so the pages can pass the app language.
const MESSAGES = {
  en: {
    credentialsRequired: "Enter your email and password.",
    passwordTooShort: (min) => `Password must be at least ${min} characters.`,
    emailRequired: "An email address is required.",
    resetFieldsRequired: "A reset token and new password are required.",
    resetDone: "Mock password reset completed.",
  },
  sv: {
    credentialsRequired: "Ange din e-postadress och ditt lösenord.",
    passwordTooShort: (min) => `Lösenordet måste vara minst ${min} tecken.`,
    emailRequired: "En e-postadress krävs.",
    resetFieldsRequired: "En återställningstoken och ett nytt lösenord krävs.",
    resetDone: "Lösenordet har återställts (demo).",
  },
};

function messagesFor(language) {
  return MESSAGES[language] ?? MESSAGES.en;
}

// Developer notice: these functions do not talk to a real server yet.
function warnMock(text) {
  if (import.meta.env.DEV) console.warn(text);
}

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function checkCredentials(email, password, text) {
  if (!String(email ?? "").trim() || !password) {
    throw new Error(text.credentialsRequired);
  }

  if (!isPasswordLongEnough(password)) {
    throw new Error(text.passwordTooShort(MIN_PASSWORD_LENGTH));
  }
}

export async function signIn({ email, password, language = "en" }) {
  const text = messagesFor(language);
  checkCredentials(email, password, text);

  warnMock(
    "authApi.signIn is a mock: credentials are not checked against an account.",
  );

  await wait(500);

  return { success: true, user: userFromEmail(email) };
}

export async function register({ email, password, language = "en" }) {
  const text = messagesFor(language);
  checkCredentials(email, password, text);

  warnMock("authApi.register is a mock: no account was created.");

  await wait(500);

  return { success: true, user: userFromEmail(email) };
}

export async function requestPasswordReset(email, language = "en") {
  const text = messagesFor(language);

  if (!String(email ?? "").trim()) {
    throw new Error(text.emailRequired);
  }

  warnMock(
    "authApi.requestPasswordReset is a mock: no request was sent and no email was delivered.",
  );

  await wait(700);

  // Dev only: with no email service, expose the link a real email would contain.
  if (import.meta.env.DEV) {
    const devResetLink = "/reset-password?token=demo";

    console.info(`authApi.requestPasswordReset dev link: ${devResetLink}`);

    return { success: true, devResetLink };
  }

  return { success: true };
}

export async function resetPassword({
  resetToken,
  newPassword,
  language = "en",
}) {
  const text = messagesFor(language);

  if (!resetToken || !newPassword) {
    throw new Error(text.resetFieldsRequired);
  }

  if (!isPasswordLongEnough(newPassword)) {
    throw new Error(text.passwordTooShort(MIN_PASSWORD_LENGTH));
  }

  warnMock(
    "authApi.resetPassword is a mock: no request was sent and no password was changed.",
  );

  return { success: true, message: text.resetDone };
}
