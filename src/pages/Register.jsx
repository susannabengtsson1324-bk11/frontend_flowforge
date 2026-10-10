import { useState } from "react";
import AuthLayout from "../components/AuthLayout.jsx";
import { Button } from "../components/UI/button.jsx";
import { Input } from "../components/UI/input.jsx";
import { Label } from "../components/UI/label.jsx";
import { MIN_PASSWORD_LENGTH, register } from "../lib/authApi.js";
import FlowForgeLogo from "../assets/FlowForge-1.svg";

export default function Register({ onRegister, onBackToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;

    setError("");

    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { user } = await register({ email, password });
      onRegister?.(user);
    } catch (caught) {
      setError(caught?.message || "We couldn't create your account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      className="register-page"
      logo={FlowForgeLogo}
      title="Create your account"
      subtitle="Sign up to get started."
      footer={
        <span>
          Already have an account?{" "}
          <button
            type="button"
            onClick={onBackToLogin}
            className="auth-back-link"
          >
            Log in
          </button>
        </span>
      }
    >
      {error && (
        <p role="alert" className="auth-error">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="register-form">
        <div>
          <Label htmlFor="register-email">Email</Label>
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
          <Label htmlFor="register-password">Password</Label>
          <Input
            id="register-password"
            type="password"
            autoComplete="new-password"
            required
            minLength={MIN_PASSWORD_LENGTH}
            aria-describedby="register-password-hint"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <p id="register-password-hint" className="auth-hint">
            At least {MIN_PASSWORD_LENGTH} characters.
          </p>
        </div>

        <div>
          <Label htmlFor="register-confirm-password">Confirm password</Label>
          <Input
            id="register-confirm-password"
            type="password"
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
        </div>

        <Button type="submit" className="auth-submit" disabled={loading}>
          {loading ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </AuthLayout>
  );
}
