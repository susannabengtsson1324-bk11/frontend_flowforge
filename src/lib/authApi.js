export async function resetPassword({ resetToken, newPassword }) {
  if (!resetToken || !newPassword) {
    throw new Error("A reset token and new password are required.");
  }

  if (import.meta.env.DEV) {
    console.warn(
      "authApi.resetPassword is a mock: no request was sent and no password was changed.",
    );
  }

  return { success: true, message: "Mock password reset completed." };
}
