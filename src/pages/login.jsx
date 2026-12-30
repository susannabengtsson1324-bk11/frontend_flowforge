import { useState } from "react";
import { Lock, LogIn as LogInIcon, Mail, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { MIN_PASSWORD_LENGTH, signIn } from "../lib/auth-api.js";
import { safeReturnTo } from "../lib/auth-return-to.js";
import { FieldHint } from "../components/ui/form.jsx";
import { Input } from "../components/ui/input.jsx";
import AuthLayout from "../components/auth-layout.jsx";
import GoogleIcon from "../components/google-icon.jsx";
import FlowForgeLogo from "../assets/flowforge-1.svg";
import FlowForgeWordmark from "../assets/flowforge-wordmark.svg";

const TEXT = {
  en: {
    title: "Welcome Back",
    subtitle: "Log in to your account",
    email: "Email",
    password: "Password",
    forgot: "Forgot password?",
    passwordPlaceholder: "Your password",
    emailHint: "The email you signed up with.",
    passwordHint: (n) => `At least ${n} characters.`,
    loading: "Logging in...",
    submit: "Log in",
    or: "or",
    google: "Continue with Google",
    googleUnavailable: "Google sign-in isn't available yet.",
    noAccount: "Don’t have an account?",
    create: "Create an account",
    error: "We couldn't log you in. Please try again.",
  },
  sv: {
    title: "Välkommen tillbaka",
    subtitle: "Logga in på ditt konto",
    email: "E-post",
    password: "Lösenord",
    forgot: "Glömt lösenordet?",
    passwordPlaceholder: "Ditt lösenord",
    emailHint: "Adressen du registrerade dig med.",
    passwordHint: (n) => `Minst ${n} tecken.`,
    loading: "Loggar in...",
    submit: "Logga in",
    or: "eller",
    google: "Fortsätt med Google",
    googleUnavailable: "Inloggning med Google är inte tillgänglig ännu.",
    noAccount: "Har du inget konto?",
    create: "Skapa ett konto",
    error: "Vi kunde inte logga in dig. Försök igen.",
  },
};

export default function LogIn({ onLogin, onForgotPassword, language = "en" }) {
  const t = TEXT[language] ?? TEXT.en;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const returnTo = safeReturnTo();

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { user } = await signIn({ email, password, language });
      onLogin?.(user);
      navigate(returnTo, { replace: true });
    } catch (caught) {
      setError(caught?.message || t.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      className="login-page"
      logo={FlowForgeLogo}
      icon={LogInIcon}
      title={t.title}
      subtitle={t.subtitle}
      footer={
        <span className="auth-footer-content">
          <span>© 2026</span>
          <img
            src={FlowForgeWordmark}
            alt="Plattformens unika logotyp"
            className="auth-footer-logo"
          />
        </span>
      }
    >
      <form onSubmit={handleSubmit}>
        <div className="hint-field">
          <label htmlFor="login-email">{t.email}</label>

          <div className="auth-input-with-icon">
            <Mail size={16} aria-hidden="true" />
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-describedby="login-email-hint"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <FieldHint id="login-email-hint">{t.emailHint}</FieldHint>
        </div>

        <div className="hint-field">
          <div className="auth-password-label">
            <label htmlFor="login-password">{t.password}</label>
            <button
              type="button"
              className="auth-back-link"
              onClick={onForgotPassword}
            >
              {t.forgot}
            </button>
          </div>

          <div className="auth-input-with-icon">
            <Lock size={16} aria-hidden="true" />
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              placeholder={t.passwordPlaceholder}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              aria-invalid={Boolean(error)}
              aria-describedby={
                error
                  ? "login-password-hint login-error"
                  : "login-password-hint"
              }
            />
          </div>
          <FieldHint id="login-password-hint" visible={password.length > 0}>
            {t.passwordHint(MIN_PASSWORD_LENGTH)}
          </FieldHint>
        </div>

        {error && (
          <p id="login-error" className="auth-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="auth-submit" disabled={loading}>
          {loading ? (
            <>
              <Loader2 size={16} className="auth-spinner" aria-hidden="true" />
              {t.loading}
            </>
          ) : (
            t.submit
          )}
        </button>
      </form>

      <div className="auth-divider" aria-hidden="true">
        <span>{t.or}</span>
      </div>

      <button
        type="button"
        className="auth-google"
        onClick={() => toast.info(t.googleUnavailable)}
      >
        <GoogleIcon />
        <span>{t.google}</span>
      </button>

      <p className="mt-7 text-center text-sm">
        {t.noAccount}{" "}
        <Link
          to={`/register${returnTo !== "/" ? `?returnTo=${encodeURIComponent(returnTo)}` : ""}`}
          className="font-medium text-primary hover:underline"
        >
          {t.create}
        </Link>
      </p>
    </AuthLayout>
  );
}
