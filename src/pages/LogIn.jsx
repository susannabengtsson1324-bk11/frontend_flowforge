import { useState } from "react";
import { Lock, LogIn as LogInIcon, Mail, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { signIn } from "../lib/authApi.js";
import { safeReturnTo } from "../lib/authReturnTo.js";
import { Input } from "../components/UI/input.jsx";
import AuthLayout from "../components/AuthLayout.jsx";
import GoogleIcon from "../components/GoogleIcon.jsx";
import FlowForgeLogo from "../assets/FlowForge-1.svg";
import FlowForgeWordmark from "../assets/FlowForgeWordmark.svg";

export default function LogIn({ onLogin, onForgotPassword }) {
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
      const { user } = await signIn({ email, password });
      onLogin?.(user);
      navigate(returnTo, { replace: true });
    } catch (caught) {
      setError(caught?.message || "We couldn't log you in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      className="login-page"
      logo={FlowForgeLogo}
      icon={LogInIcon}
      title="Welcome Back"
      subtitle="Log in to your account"
      footer={
        <span className="auth-footer-content">
          <span>© 2026</span>
          <img
            src={FlowForgeWordmark}
            alt="FlowForge"
            className="auth-footer-logo"
          />
        </span>
      }
    >
      <form onSubmit={handleSubmit}>
        <label htmlFor="login-email">Email</label>

        <div className="auth-input-with-icon">
          <Mail size={16} aria-hidden="true" />
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="auth-password-label">
          <label htmlFor="login-password">Password</label>
          <button
            type="button"
            className="auth-back-link"
            onClick={onForgotPassword}
          >
            Forgot password?
          </button>
        </div>

        <div className="auth-input-with-icon">
          <Lock size={16} aria-hidden="true" />
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            placeholder="Your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "login-error" : undefined}
          />
        </div>

        {error && (
          <p id="login-error" className="auth-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="auth-submit" disabled={loading}>
          {loading ? (
            <>
              <Loader2 size={16} className="auth-spinner" />
              Logging in...
            </>
          ) : (
            "Log in"
          )}
        </button>
      </form>

      <div className="auth-divider" aria-hidden="true">
        <span>or</span>
      </div>

      <button
        type="button"
        className="auth-google"
        onClick={() => toast.info("Google sign-in isn't available yet.")}
      >
        <GoogleIcon />
        <span>Continue with Google</span>
      </button>

      <p className="mt-7 text-center text-sm">
        Don’t have an account?{" "}
        <Link
          to={`/register${returnTo !== "/" ? `?returnTo=${encodeURIComponent(returnTo)}` : ""}`}
          className="font-medium text-primary hover:underline"
        >
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}