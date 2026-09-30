export default function UserNotRegisteredError() {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-background p-4"
      role="alert"
    >
      <section className="w-full max-w-md rounded-xl border border-border glass p-6 shadow-soft">
        <h1 className="text-lg font-semibold text-foreground">
          Account not registered
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This account isn’t registered for FlowForge. Contact your
          administrator for access.
        </p>
      </section>
    </main>
  );
}