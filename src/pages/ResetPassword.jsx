import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AlertTriangle, Loader2, Lock } from "lucide-react";
import { Button } from "../components/UI/button.jsx";
import { Input } from "../components/UI/input.jsx";
import { Label } from "../components/UI/label.jsx";
import { createPageUrl } from "../components/utils";
import AuthLayout from "../components/AuthLayout.jsx";


export default function ResetPassword({ onResetPassword }) {
  const [searchParams] = useSearchParams();
  const resetToken = searchParams.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetComplete, setResetComplete] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!onResetPassword) {
      setError("Password reset is not connected to an authentication service.");
      return;
    }

    setLoading(true);

    try {
      await onResetPassword({ resetToken, newPassword });
      setResetComplete(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reset password.");
    } finally {
      setLoading(false);
    }
  }

  if (!resetToken) {
    return (
      <AuthLayout
        icon={AlertTriangle}
        title="Invalid reset link"
        subtitle="This password reset link is missing or invalid."
        footer={
          <Link to="/" className="font-medium text-primary hover:underline">
            Return to login
          </Link>
        }
      >
        <p className="text-center text-sm">
          The link is incomplete. Return to login to request a new reset link.
        </p>
      </AuthLayout>
    );
  }

  if (resetComplete) {
    return (
      <AuthLayout
        icon={Lock}
        title="Password updated"
        subtitle="Your password has been reset."
        footer={
          <Link to="/" className="font-medium text-primary hover:underline">
            Return to login
          </Link>
        }
      >
        <p className="text-center text-sm">
          You can now log in with your new password.
        </p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      icon={Lock}
      title="New password"
      subtitle="Enter and confirm your new password."
    >
      {error && (
        <p className="mb-4 text-sm text-destructive" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="new-password">New password</Label>
          <Input
            id="new-password"
            type="password"
            autoComplete="new-password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            minLength={8}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirm-password">Confirm password</Label>
          <Input
            id="confirm-password"
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            minLength={8}
            required
          />
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Resetting…
            </>
          ) : (
            "Reset password"
          )}
        </Button>
      </form>
    </AuthLayout>
  );
}