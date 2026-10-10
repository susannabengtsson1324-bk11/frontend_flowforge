import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Loader2, Mail } from "lucide-react";
import AuthLayout from "../components/AuthLayout.jsx";
import { requestPasswordReset } from "../lib/authApi.js";

export default function ForgotPassword({ onBackToLogin }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [devLink, setDevLink] = useState("");
  const [error, setError] = useState("");
  const sentRef = useRef(null);

  useEffect(() => {
    if (sent) sentRef.current?.focus();
  }, [sent]);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await requestPasswordReset(email);
      setDevLink(result?.devResetLink ?? "");
      setSent(true);
    } catch {
      setError("We couldn't send the reset link. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      icon={Mail}
      title="Reset password"
      subtitle="We'll send you a link to reset it"
      footer={
        <button
          type="button"
          className="auth-back-link"
          onClick={onBackToLogin}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back to login
        </button>
      }
    >
      {sent ? (
        <div
          className="forgot-password-sent"
          role="status"
          tabIndex={-1}
          ref={sentRef}
        >
          <p>
            If an account exists for <strong>{email}</strong>, you will receive
            a password reset link shortly.
          </p>
          {devLink && (
            <p className="auth-hint">
              Demo only: no email is sent.{" "}
              <Link to={devLink} className="auth-back-link">
                Open the reset link
              </Link>
            </p>
          )}
          <button
            type="button"
            className="auth-back-link"
            onClick={() => setSent(false)}
          >
            Use a different email
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="forgot-password-form">
          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <label htmlFor="reset-email">Email address</label>

          <div className="auth-input-with-icon">
            <Mail size={16} aria-hidden="true" />
            <input
              id="reset-email"
              type="email"
              autoComplete="email"
              autoFocus
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 size={16} className="auth-spinner" />
                Sending...
              </>
            ) : (
              "Send reset link"
            )}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
