import { forwardRef } from "react";

const joinClasses = (...classes) => classes.filter(Boolean).join(" ");

/* A message box inside the page, for example a warning above a form.
   The look lives in CSS (section 25, "Inline alert"), keyed on data-variant.

   role: "alert" interrupts a screen reader, so it is only the default for
   the destructive variant. Pass role yourself to override. */
export const Alert = forwardRef(function Alert(
  { className, variant = "default", role, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      role={role ?? (variant === "destructive" ? "alert" : "status")}
      data-variant={variant}
      className={joinClasses("alert", className)}
      {...props}
    />
  );
});

/* A label for the message, not a section heading, so it stays out of the
   page's heading outline (h1 → h2 → h3 → h4). */
export const AlertTitle = forwardRef(function AlertTitle(
  { className, ...props },
  ref,
) {
  return (
    <p ref={ref} className={joinClasses("alert-title", className)} {...props} />
  );
});

export const AlertDescription = forwardRef(function AlertDescription(
  { className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={joinClasses("alert-description", className)}
      {...props}
    />
  );
});
