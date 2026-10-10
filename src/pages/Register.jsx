import { useState } from "react";
import AuthLayout from "../components/AuthLayout.jsx";
import { Button } from "../components/UI/button.jsx";
import { Input } from "../components/UI/input.jsx";
import { Label } from "../components/UI/label.jsx";
import FlowForgeLogo from "../assets/FlowForge-1.svg";

export default function Register({ onRegister, onBackToLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    onRegister?.({ email });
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
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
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

        <Button type="submit" className="auth-submit">
          Create account
        </Button>
      </form>
    </AuthLayout>
  );
}
