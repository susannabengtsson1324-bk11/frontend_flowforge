import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Loader2, Mail } from "lucide-react";
import AuthLayout from "../components/auth-layout.jsx";
import { FieldHint, fillIn, FloatingField } from "../components/ui/form.jsx";

import { requestPasswordReset } from "../lib/auth-api.js";

const TEXT = {
  en: {
    title: "Reset password",
    subtitle: "We'll send you a link to reset it",
    back: "Back to login",
    sentBefore: "If an account exists for ",
    sentAfter: ", you will receive a password reset link shortly.",
    demo: "Demo only: no email is sent.",
    openLink: "Open the reset link",
    differentEmail: "Use a different email",
    emailLabel: "Email address",
    yourEmail: "your email",
    emailHint: "The email you signed up with.",
    sending: "Sending...",
    submit: "Send reset link",
    error: "We couldn't send the reset link. Please try again.",
  },
  sv: {
    title: "Återställ lösenord",
    subtitle: "Vi skickar en länk så att du kan återställa det",
    back: "Tillbaka till inloggningen",
    sentBefore: "Om det finns ett konto för ",
    sentAfter: " får du snart en länk för att återställa lösenordet.",
    demo: "Endast demo: inget e-postmeddelande skickas.",
    openLink: "Öppna återställningslänken",
    differentEmail: "Använd en annan e-postadress",
    emailLabel: "E-postadress",
    yourEmail: "din e-post",
    emailHint: "Adressen du registrerade dig med.",
    sending: "Skickar...",
    submit: "Skicka återställningslänk",
    error: "Vi kunde inte skicka återställningslänken. Försök igen.",
  },
};

export default function ForgotPassword({ onBackToLogin, language = "en" }) {
  const t = TEXT[language] ?? TEXT.en;
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [devLink, setDevLink] = useState("");
  const [hasError, setHasError] = useState(false);
  const sentRef = useRef(null);

  useEffect(() => {
    if (sent) sentRef.current?.focus();
  }, [sent]);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setHasError(false);

    try {
      const result = await requestPasswordReset(email, language);
      setDevLink(result?.devResetLink ?? "");
      setSent(true);
    } catch {
      setHasError(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      icon={Mail}
      title={t.title}
      subtitle={t.subtitle}
      footer={
        <button
          type="button"
          className="auth-back-link"
          onClick={onBackToLogin}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          {t.back}
        </button>
      }
    >
      {sent ? (
        <div className="forgot-password-sent" tabIndex={-1} ref={sentRef}>
          <p>
            {t.sentBefore}
            <strong>{email}</strong>
            {t.sentAfter}
          </p>
          {devLink && (
            <p className="auth-hint">
              {t.demo}{" "}
              <Link to={devLink} className="auth-back-link">
                {t.openLink}
              </Link>
            </p>
          )}
          <button
            type="button"
            className="auth-back-link"
            onClick={() => setSent(false)}
          >
            {t.differentEmail}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="forgot-password-form">
          {hasError && (
            <p id="reset-error" className="auth-error" role="alert">
              {t.error}
            </p>
          )}

          <div className="hint-field">
            <FloatingField
              label={t.emailLabel}
              htmlFor="reset-email"
              icon={Mail}
            >
              <input
                id="reset-email"
                type="email"
                autoComplete="email"
                placeholder={fillIn(t.yourEmail, language)}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={hasError || undefined}
                aria-describedby={
                  hasError ? "reset-email-hint reset-error" : "reset-email-hint"
                }
                required
              />
            </FloatingField>
            <FieldHint id="reset-email-hint">{t.emailHint}</FieldHint>
          </div>

          <button
            type="submit"
            className="auth-submit"
            disabled={loading || !email.trim()}
          >
            {loading ? (
              <>
                <Loader2
                  size={16}
                  className="auth-spinner"
                  aria-hidden="true"
                />
                {t.sending}
              </>
            ) : (
              t.submit
            )}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
