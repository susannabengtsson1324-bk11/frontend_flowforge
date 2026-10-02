import { useState } from "react";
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
    <main className="register-page mx-auto w-full max-w-md space-y-6 p-6">
      <header className="register-header">
        <img src={FlowForgeLogo} alt="FlowForge" className="register-logo" />
        <h1 className="text-2xl font-semibold">Create your account</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Sign up to get started.
        </p>
      </header>

      {error && (
        <p
          role="alert"
          className="rounded-md bg-destructive/10 p-3 text-sm text-destructive"
        >
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="register-form">
        <div className="space-y-2">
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

        <div className="space-y-2">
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

        <div className="space-y-2">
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

      <p className="text-center text-sm">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onBackToLogin}
          className="font-medium text-primary hover:underline"
        >
          Log in
        </button>
      </p>
    </main>
  );
}
