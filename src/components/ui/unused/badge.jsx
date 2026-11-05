const joinClasses = (...classes) => classes.filter(Boolean).join(" ");

const baseClass =
  "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-[length:var(--text-label)] font-semibold transition-colors";

const variants = {
  default: "border-transparent bg-primary text-primary-foreground shadow",
  secondary: "border-transparent bg-secondary text-secondary-foreground",
  destructive:
    "border-transparent bg-destructive text-destructive-foreground shadow",
  outline: "border-border text-foreground",
};

const STATUSES = ["online", "offline", "dnd"];

function badgeVariants({ variant = "default" } = {}) {
  return joinClasses(baseClass, variants[variant] ?? variants.default);
}

/* A small label, optionally with a status dot.
   The dot is colour only, so statusLabel says the same thing in words for
   screen readers ("Online", "Upptagen" …). Pass it in the page's language.
   Dot colours live in CSS (section 12, "Badge"), keyed on data-status. */
function Badge({
  className,
  variant = "default",
  status,
  statusLabel,
  children,
  ...props
}) {
  const knownStatus = STATUSES.includes(status) ? status : null;

  return (
    <span
      className={joinClasses(badgeVariants({ variant }), className)}
      {...props}
    >
      {knownStatus && (
        <>
          <span
            className="badge__dot"
            data-status={knownStatus}
            aria-hidden="true"
          />
          {statusLabel && <span className="sr-only">{statusLabel}: </span>}
        </>
      )}
      {children}
    </span>
  );
}

export { Badge, badgeVariants };
