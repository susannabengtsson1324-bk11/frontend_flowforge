import { base44 } from "../api/base44Client.js";

export async function resetPassword({ resetToken, newPassword }) {
  if (!resetToken) {
    throw new Error("The password reset token is missing.");
  }

  return base44.auth.resetPassword({ resetToken, newPassword });
}