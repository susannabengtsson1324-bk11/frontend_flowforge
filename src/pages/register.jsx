import { useState } from "react";
import AuthLayout from "../components/auth-layout.jsx";
import { Button } from "../components/ui/button.jsx";
import {
  FieldHint,
  fillIn,
  FloatingField,
  HelpLink,
  HelpPanel,
} from "../components/ui/form.jsx";
import { Input } from "../components/ui/input.jsx";

import {
  checkNewPassword,
  MIN_PASSWORD_LENGTH,
  register,
} from "../lib/auth-api.js";
import FlowForgeLogo from "../assets/flowforge-1.svg";

const TEXT = {
  en: {
    title: "Create your account",
    subtitle: "Sign up to get started.",
    haveAccount: "Already have an account?",
    login: "Log in",
    email: "Email",
    password: "Password",
    hint: (n) => `At least ${n} characters.`,
    confirm: "Confirm password",
    creating: "Creating account...",
    create: "Create account",
    tooShort: (n) => `Password must be at least ${n} characters.`,
    mismatch: "Passwords do not match.",
    failed: "We couldn't create your account.",
    yourEmail: "your email",
    aPassword: "a password",
    samePassword: "the same password",
    emailHint: "You will use this to log in.",
    confirmHint: "Type the same password again.",
    why: "Why do we ask for this information?",
    whyText:
      "Your email is your login, and the first part becomes your name in FlowForge.",
    privacy: "this demo does not send or save your password.",
  },
  sv: {
    title: "Skapa ditt konto",
    subtitle: "Registrera dig för att komma igång.",
    haveAccount: "Har du redan ett konto?",
    login: "Logga in",
    email: "E-post",
    password: "Lösenord",
    hint: (n) => `Minst ${n} tecken.`,
    confirm: "Bekräfta lösenord",
    creating: "Skapar konto...",
    create: "Skapa konto",
    tooShort: (n) => `Lösenordet måste vara minst ${n} tecken.`,
    mismatch: "Lösenorden matchar inte.",
    failed: "Vi kunde inte skapa ditt konto.",
    yourEmail: "din e-post",
    aPassword: "ett lösenord",
    samePassword: "samma lösenord",
    emailHint: "Du loggar in med den här adressen.",
    confirmHint: "Skriv samma lösenord igen.",
    why: "Varför frågar vi efter det här?",
    whyText:
      "Du loggar in med din e-post, och första delen blir ditt namn i FlowForge.",
    privacy: "demon varken skickar eller sparar ditt lösenord.",
  },
};

export default function Register({
  onRegister,
  onBackToLogin,
  language = "en",
}) {
  const t = TEXT[language] ?? TEXT.en;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // The button stays off until every prompt has been answered.
  const isFilled = email.trim() && password && confirmPassword;

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;

    setError("");

    const problem = checkNewPassword(password, confirmPassword);

    if (problem === "tooShort") {
      setError(t.tooShort(MIN_PASSWORD_LENGTH));
      return;
    }

    if (problem === "mismatch") {
      setError(t.mismatch);
      return;
    }

    setLoading(true);

    try {
      const { user } = await register({ email, password, language });
      onRegister?.(user);
    } catch (caught) {
      setError(caught?.message || t.failed);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      className="register-page"
      logo={FlowForgeLogo}
      title={t.title}
      subtitle={t.subtitle}
      aside={
        <HelpPanel language={language} privacy={t.privacy}>
          <HelpLink question={t.why}>{t.whyText}</HelpLink>
        </HelpPanel>
      }
      footer={
        <span>
          {t.haveAccount}{" "}
          <button
            type="button"
            onClick={onBackToLogin}
            className="auth-back-link"
          >
            {t.login}
          </button>
        </span>
      }
    >
      {error && (
        <p id="register-error" role="alert" className="auth-error">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="register-form">
        <div className="hint-field">
          <FloatingField label={t.email} htmlFor="register-email">
            <Input
              id="register-email"
              placeholder={fillIn(t.yourEmail, language)}
              type="email"
              autoComplete="email"
              aria-describedby="register-email-hint"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </FloatingField>
          <FieldHint id="register-email-hint">{t.emailHint}</FieldHint>
        </div>

        <div className="hint-field">
          <FloatingField label={t.password} htmlFor="register-password">
            <Input
              id="register-password"
              placeholder={fillIn(t.aPassword, language)}
              type="password"
              autoComplete="new-password"
              required
              minLength={MIN_PASSWORD_LENGTH}
              aria-invalid={Boolean(error)}
              aria-describedby={
                error
                  ? "register-password-hint register-error"
                  : "register-password-hint"
              }
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </FloatingField>
          <FieldHint id="register-password-hint" visible={password.length > 0}>
            {t.hint(MIN_PASSWORD_LENGTH)}
          </FieldHint>
        </div>

        <div className="hint-field">
          <FloatingField label={t.confirm} htmlFor="register-confirm-password">
            <Input
              id="register-confirm-password"
              placeholder={fillIn(t.samePassword, language)}
              type="password"
              autoComplete="new-password"
              required
              aria-invalid={Boolean(error)}
              aria-describedby={
                error
                  ? "register-confirm-hint register-error"
                  : "register-confirm-hint"
              }
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
            />
          </FloatingField>
          <FieldHint
            id="register-confirm-hint"
            visible={confirmPassword.length > 0}
          >
            {t.confirmHint}
          </FieldHint>
        </div>

        <Button
          type="submit"
          className="auth-submit"
          disabled={loading || !isFilled}
        >
          {loading ? t.creating : t.create}
        </Button>
      </form>
    </AuthLayout>
  );
}
