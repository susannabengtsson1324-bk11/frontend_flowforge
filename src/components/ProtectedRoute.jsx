import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useAuth } from "../lib/AuthContext.jsx";
import UserNotRegisteredError from "./UserNotRegisteredError.jsx";

function DefaultFallback() {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      role="status"
      aria-label="Checking authentication"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-800" />
    </div>
  );
}

export default function ProtectedRoute({
  fallback = <DefaultFallback />,
  unauthenticatedElement = null,
}) {
  const {
    isAuthenticated,
    isLoadingAuth,
    authChecked,
    authError,
    checkUserAuth,
  } = useAuth();

  useEffect(() => {
    if (!authChecked && !isLoadingAuth) {
      checkUserAuth();
    }
  }, [authChecked, isLoadingAuth, checkUserAuth]);

  if (isLoadingAuth || !authChecked) {
    return fallback;
  }

  if (authError?.type === "user_not_registered") {
    return <UserNotRegisteredError />;
  }

  if (authError || !isAuthenticated) {
    return unauthenticatedElement;
  }

  return <Outlet />;
}