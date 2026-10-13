import { useState } from "react";
import AuthLayout from "../components/auth-layout.jsx";
import { Button } from "../components/ui/button.jsx";
import { Input } from "../components/ui/input.jsx";
import { Label } from "../components/ui/label.jsx";
// NOTE: authApi.js -> auth-api.js, FlowForge-1.svg -> flowforge-1.svg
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
      // caught.message comes from the API and may be English-only.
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
        <div>
          <Label htmlFor="register-email">{t.email}</Label>
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <div>
          <Label htmlFor="register-password">{t.password}</Label>
          <Input
            id="register-password"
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
          <p id="register-password-hint" className="auth-hint">
            {t.hint(MIN_PASSWORD_LENGTH)}
          </p>
        </div>

        <div>
          <Label htmlFor="register-confirm-password">{t.confirm}</Label>
          <Input
            id="register-confirm-password"
            type="password"
            autoComplete="new-password"
            required
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "register-error" : undefined}
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
        </div>

        <Button type="submit" className="auth-submit" disabled={loading}>
          {loading ? t.creating : t.create}
        </Button>
      </form>
    </AuthLayout>
  );
}
