import * as React from "react";

const alertStyles = {
  default: {
    borderColor: "var(--border-color, #444)",
    color: "var(--text-color, #f5f5f5)",
    backgroundColor: "var(--surface-color, #111)",
  },
  destructive: {
    borderColor: "var(--destructive-color, #dc2626)",
    color: "var(--destructive-color, #dc2626)",
    backgroundColor: "var(--surface-color, #111)",
  },
};

export const Alert = React.forwardRef(function Alert(
  { className = "", variant = "default", style, ...props },
  ref,
) {
  const variantStyle = alertStyles[variant] ?? alertStyles.default;

  return (
    <div
      ref={ref}
      role="alert"
      data-variant={variant}
      className={`alert ${className}`.trim()}
      style={{
        position: "relative",
        width: "100%",
        boxSizing: "border-box",
        padding: "0.75rem 1rem",
        border: "1px solid",
        borderRadius: "0.5rem",
        fontSize: "0.875rem",
        ...variantStyle,
        ...style,
      }}
      {...props}
    />
  );
});

export const AlertTitle = React.forwardRef(function AlertTitle(
  { className = "", style, ...props },
  ref,
) {
  return (
    <h5
      ref={ref}
      className={`alert-title ${className}`.trim()}
      style={{
        margin: "0 0 0.25rem",
        fontWeight: 600,
        lineHeight: 1.2,
        ...style,
      }}
      {...props}
    />
  );
});

export const AlertDescription = React.forwardRef(function AlertDescription(
  { className = "", style, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={`alert-description ${className}`.trim()}
      style={{
        fontSize: "0.875rem",
        lineHeight: 1.5,
        ...style,
      }}
      {...props}
    />
  );
});
