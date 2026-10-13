const baseClass =
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors";

const variants = {
  default: "border-transparent bg-primary text-primary-foreground shadow",
  secondary: "border-transparent bg-secondary text-secondary-foreground",
  destructive:
    "border-transparent bg-destructive text-destructive-foreground shadow",
  outline: "border-border text-foreground",
};

const statusColors = {
  online: "#00ff66",
  offline: "#ff3333",
  dnd: "#ffcc00",
};

function badgeVariants({ variant = "default" } = {}) {
  return `${baseClass} ${variants[variant] ?? variants.default}`;
}

function Badge({
  className = "",
  variant = "default",
  status,
  children,
  ...props
}) {
  return (
    <span
      className={`${badgeVariants({ variant })} ${className}`.trim()}
      {...props}
    >
      {status && (
        <span
          aria-hidden="true"
          style={{
            width: 8,
            height: 8,
            marginRight: 6,
            borderRadius: "50%",
            backgroundColor: statusColors[status] ?? statusColors.offline,
            flex: "0 0 auto",
          }}
        />
      )}
      {children}
    </span>
  );
}

export { Badge, badgeVariants };
