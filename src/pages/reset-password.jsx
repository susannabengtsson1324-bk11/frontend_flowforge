import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AlertTriangle, Loader2, Lock } from "lucide-react";
import { FieldHint, fillIn, FloatingField } from "../components/ui/form.jsx";
import { Input } from "../components/ui/input.jsx";
import AuthLayout from "../components/auth-layout.jsx";
import { checkNewPassword, MIN_PASSWORD_LENGTH } from "../lib/auth-api.js";

const TEXT = {
  en: {
    invalidTitle: "Invalid reset link",
    invalidSubtitle: "This password reset link is missing or invalid.",
    invalidText:
      "The link is incomplete. Return to login to request a new reset link.",
    backToLogin: "Return to login",
    doneTitle: "Password updated",
    doneSubtitle: "Your password has been reset.",
    doneText: "You can now log in with your new password.",
    title: "New password",
    subtitle: "Enter and confirm your new password.",
    newPassword: "New password",
    hint: (n) => `At least ${n} characters.`,
    confirm: "Confirm password",
    aNewPassword: "a new password",
    samePassword: "the same password",
    confirmHint: "Type the same password again.",
    resetting: "Resetting…",
    submit: "Reset password",
    tooShort: (n) => `Password must be at least ${n} characters.`,
    mismatch: "Passwords do not match.",
    notConnected:
      "Password reset is not connected to an authentication service.",
    failed: "Failed to reset password.",
  },
  sv: {
    invalidTitle: "Ogiltig återställningslänk",
    invalidSubtitle:
      "Länken för att återställa lösenordet saknas eller är ogiltig.",
    invalidText:
      "Länken är ofullständig. Gå tillbaka till inloggningen och begär en ny länk.",
    backToLogin: "Tillbaka till inloggningen",
    doneTitle: "Lösenordet har uppdaterats",
    doneSubtitle: "Ditt lösenord har återställts.",
    doneText: "Du kan nu logga in med ditt nya lösenord.",
    title: "Nytt lösenord",
    subtitle: "Ange och bekräfta ditt nya lösenord.",
    newPassword: "Nytt lösenord",
    hint: (n) => `Minst ${n} tecken.`,
    confirm: "Bekräfta lösenord",
    aNewPassword: "ett nytt lösenord",
    samePassword: "samma lösenord",
    confirmHint: "Skriv samma lösenord igen.",
    resetting: "Återställer…",
    submit: "Återställ lösenord",
    tooShort: (n) => `Lösenordet måste vara minst ${n} tecken.`,
    mismatch: "Lösenorden matchar inte.",
    notConnected:
      "Lösenordsåterställning är inte kopplad till någon inloggningstjänst.",
    failed: "Det gick inte att återställa lösenordet.",
  },
};

export default function ResetPassword({ onResetPassword, language = "en" }) {
  const t = TEXT[language] ?? TEXT.en;
  const [searchParams] = useSearchParams();
  const resetToken = searchParams.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetComplete, setResetComplete] = useState(false);

  // The button stays off until both prompts have been answered.
  const isFilled = newPassword && confirmPassword;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const problem = checkNewPassword(newPassword, confirmPassword);

    if (problem === "tooShort") {
      setError(t.tooShort(MIN_PASSWORD_LENGTH));
      return;
    }

    if (problem === "mismatch") {
      setError(t.mismatch);
      return;
    }

    if (!onResetPassword) {
      setError(t.notConnected);
      return;
    }

    setLoading(true);

    try {
      await onResetPassword({ resetToken, newPassword, language });
      setResetComplete(true);
    } catch (err) {
      // err.message comes from the API and may be English-only.
      setError(err instanceof Error ? err.message : t.failed);
    } finally {
      setLoading(false);
    }
  }

  if (!resetToken) {
    return (
      <AuthLayout
        icon={AlertTriangle}
        title={t.invalidTitle}
        subtitle={t.invalidSubtitle}
        footer={
          <Link to="/login" className="auth-back-link">
            {t.backToLogin}
          </Link>
        }
      >
        <p className="auth-text">{t.invalidText}</p>
      </AuthLayout>
    );
  }

  if (resetComplete) {
    return (
      <AuthLayout
        icon={Lock}
        title={t.doneTitle}
        subtitle={t.doneSubtitle}
        footer={
          <Link to="/login" className="auth-back-link">
            {t.backToLogin}
          </Link>
        }
      >
        <p className="auth-text">{t.doneText}</p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout icon={Lock} title={t.title} subtitle={t.subtitle}>
      {error && (
        <p id="reset-password-error" className="auth-error" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <div className="hint-field">
          <FloatingField label={t.newPassword} htmlFor="new-password">
            <Input
              id="new-password"
              placeholder={fillIn(t.aNewPassword, language)}
              type="password"
              autoComplete="new-password"
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              minLength={MIN_PASSWORD_LENGTH}
              aria-invalid={Boolean(error)}
              aria-describedby={
                error
                  ? "new-password-hint reset-password-error"
                  : "new-password-hint"
              }
              required
            />
          </FloatingField>
          <FieldHint id="new-password-hint" visible={newPassword.length > 0}>
            {t.hint(MIN_PASSWORD_LENGTH)}
          </FieldHint>
        </div>

        <div className="hint-field">
          <FloatingField label={t.confirm} htmlFor="confirm-password">
            <Input
              id="confirm-password"
              placeholder={fillIn(t.samePassword, language)}
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              minLength={MIN_PASSWORD_LENGTH}
              aria-invalid={Boolean(error)}
              aria-describedby={
                error
                  ? "confirm-password-hint reset-password-error"
                  : "confirm-password-hint"
              }
              required
            />
          </FloatingField>
          <FieldHint
            id="confirm-password-hint"
            visible={confirmPassword.length > 0}
          >
            {t.confirmHint}
          </FieldHint>
        </div>

        <button
          type="submit"
          className="auth-submit"
          disabled={loading || !isFilled}
        >
          {loading ? (
            <>
              <Loader2 size={16} className="auth-spinner" aria-hidden="true" />
              {t.resetting}
            </>
          ) : (
            t.submit
          )}
        </button>
      </form>
    </AuthLayout>
  );
}
