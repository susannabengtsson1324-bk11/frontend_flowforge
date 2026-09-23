import { useState } from "react";
import { ArrowLeft, Loader2, Mail } from "lucide-react";
import AuthLayout from "../components/AuthLayout.jsx";

export default function ForgotPassword({ onBackToLogin }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 700));

    setLoading(false);
    setSent(true);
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
        <p className="text-center">
          If an account exists with that email, you will receive a password
          reset link shortly.
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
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

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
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