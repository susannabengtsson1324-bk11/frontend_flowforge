import { useEffect, useState } from "react";
import { Loader2, ShieldCheck } from "lucide-react";
import { appParams } from "../lib/app-params.js";
import AuthLayout from "../components/AuthLayout.jsx";

export default function OAuthConsent() {
  const ctx = new URLSearchParams(window.location.search).get("ctx");
  const [info, setInfo] = useState(null);
  const [checking, setChecking] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [decided, setDecided] = useState("");
  const [error, setError] = useState("");
  const [reconnect, setReconnect] = useState("");
  const [openAccordion, setOpenAccordion] = useState("");

  useEffect(() => {
    async function loadConsentInfo() {
      let redirecting = false;

      try {
        if (!ctx) {
          setError("This authorization link is invalid or has expired.");
          return;
        }

        const headers = {};
        if (appParams.token) {
          headers.Authorization = `Bearer ${appParams.token}`;
        }

        const response = await fetch(
          `/api/apps/${appParams.appId}/mcp/consent-info?handle=${encodeURIComponent(ctx)}`,
          {
            credentials: "include",
            headers,
          },
        );

        if (!response.ok) {
          setError("This authorization link is invalid or has expired.");
          return;
        }

        const data = await response.json();

        if (!data.authenticated) {
          const returnTo =
            `${window.location.pathname}?ctx=${encodeURIComponent(ctx)}`;
          const encoded = encodeURIComponent(returnTo);
          const loginPath = data.login_path || "/login";

          redirecting = true;
          window.location.href =
            `${loginPath}?returnTo=${encoded}&from_url=${encoded}`;
          return;
        }

        setInfo(data);
      } catch {
        setError("Could not load this authorization request.");
      } finally {
        if (!redirecting) {
          setChecking(false);
        }
      }
    }

    loadConsentInfo();
  }, [ctx]);

  async function respond(action) {
    setSubmitting(true);
    setError("");

    try {
      const headers = {
        "Content-Type": "application/json",
      };

      if (appParams.token) {
        headers.Authorization = `Bearer ${appParams.token}`;
      }

      const response = await fetch(
        `/api/apps/${appParams.appId}/mcp/authorize-grant`,
        {
          method: "POST",
          credentials: "include",
          headers,
          body: JSON.stringify({ ctx, action }),
        },
      );

      if (!response.ok) {
        if (response.status === 401) {
          const returnTo =
            `${window.location.pathname}?ctx=${encodeURIComponent(ctx)}`;
          const encoded = encodeURIComponent(returnTo);
          const loginPath = info?.login_path || "/login";

          window.location.href =
            `${loginPath}?returnTo=${encoded}&from_url=${encoded}`;
          return;
        }

        if ([400, 403, 404, 409].includes(response.status)) {
          let detail = "";

          try {
            const data = await response.json();
            detail = data.detail || "";
          } catch {
            // Use the default message.
          }

          setReconnect(
            detail ||
              "This authorization can no longer be completed. Reconnect from your AI client.",
          );
          setSubmitting(false);
          return;
        }

        throw new Error("Could not complete authorization.");
      }

      const data = await response.json();

      if (data.redirect_url) {
        window.location.href = data.redirect_url;
      }

      if (!/^https?:/i.test(data.redirect_url || "")) {
        setDecided(action);
        setSubmitting(false);
      }
    } catch (submitError) {
      setError(submitError.message);
      setSubmitting(false);
    }
  }

  if (checking) {
    return (
      <AuthLayout icon={ShieldCheck} title="Authorize access">
        <div className="flex items-center justify-center gap-2 py-6 text-muted-foreground">
          <Loader2 size={20} className="animate-spin" aria-hidden="true" />
          Loading…
        </div>
      </AuthLayout>
    );
  }

  const client = info?.client_name || "An AI client";
  const appName = info?.app_name || "this app";

  if (decided) {
    return (
      <AuthLayout
        icon={ShieldCheck}
        title={decided === "approve" ? "Access granted" : "Access denied"}
        subtitle={`You can return to ${client} and close this window.`}
      />
    );
  }

  if (reconnect) {
    return (
      <AuthLayout icon={ShieldCheck} title="Reconnect required">
        <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          {reconnect}
        </div>
      </AuthLayout>
    );
  }

  if (error && !info) {
    return (
      <AuthLayout icon={ShieldCheck} title="Authorize access">
        <div className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      </AuthLayout>
    );
  }

  const tools = Array.isArray(info?.tools) ? info.tools : [];

  return (
    <AuthLayout
      icon={ShieldCheck}
      title="Authorize access"
      subtitle={`${client} wants to access ${appName} on your behalf`}
    >
      {error && (
        <div className="mb-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <p className="mb-2 text-sm font-medium text-foreground">
        {tools.length
          ? `It will be able to use these tools in ${appName}:`
          : "No tools requested."}
      </p>

      {tools.length > 0 && (
        <ul className="mb-6 space-y-2 text-sm">
          {tools.map((tool) => (
            <li key={tool.name} className="flex flex-col">
              <span className="font-medium text-foreground">
                {tool.title || tool.name}
              </span>
              {tool.description && (
                <span className="text-muted-foreground">
                  {tool.description}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className="flex gap-3">
        <button
          type="button"
          className="auth-google h-12 flex-1 font-medium"
          disabled={submitting}
          onClick={() => respond("deny")}
        >
          Deny
        </button>

        <button
          type="button"
          className="auth-submit flex h-12 flex-1 items-center justify-center gap-2 font-medium"
          disabled={submitting}
          onClick={() => respond("approve")}
        >
          {submitting && (
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
          )}
          Approve
        </button>
      </div>
    </AuthLayout>
  );
}