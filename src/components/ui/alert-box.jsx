import { forwardRef } from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import { Button } from "./button.jsx";

const joinClasses = (...classes) => classes.filter(Boolean).join(" ");

/* A dialog that asks the user to confirm or cancel, for example before
   deleting something. Radix handles the focus trap, Escape, and the
   aria roles; these wrappers only add FlowForge's class names.
   Layout on small screens lives in CSS (section 25), not here. */

const AlertDialog = AlertDialogPrimitive.Root;
const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
const AlertDialogPortal = AlertDialogPrimitive.Portal;

const AlertDialogOverlay = forwardRef(function AlertDialogOverlay(
  { className, ...props },
  ref,
) {
  return (
    <AlertDialogPrimitive.Overlay
      ref={ref}
      className={joinClasses("ff-alert-overlay", className)}
      {...props}
    />
  );
});

const AlertDialogContent = forwardRef(function AlertDialogContent(
  { className, children, ...props },
  ref,
) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        ref={ref}
        className={joinClasses("ff-alert-content", className)}
        {...props}
      >
        {children}
      </AlertDialogPrimitive.Content>
    </AlertDialogPortal>
  );
});

function AlertDialogHeader({ className, ...props }) {
  return (
    <div className={joinClasses("ff-alert-header", className)} {...props} />
  );
}

function AlertDialogFooter({ className, ...props }) {
  return (
    <div className={joinClasses("ff-alert-footer", className)} {...props} />
  );
}

const AlertDialogTitle = forwardRef(function AlertDialogTitle(
  { className, ...props },
  ref,
) {
  return (
    <AlertDialogPrimitive.Title
      ref={ref}
      className={joinClasses("ff-alert-title", className)}
      {...props}
    />
  );
});

const AlertDialogDescription = forwardRef(function AlertDialogDescription(
  { className, ...props },
  ref,
) {
  return (
    <AlertDialogPrimitive.Description
      ref={ref}
      className={joinClasses("ff-alert-description", className)}
      {...props}
    />
  );
});

/* The confirming button. Destructive by default, because an alert dialog
   usually confirms something that can't be undone. */
const AlertDialogAction = forwardRef(function AlertDialogAction(
  { children, className, variant = "destructive", size = "default", ...props },
  ref,
) {
  return (
    <AlertDialogPrimitive.Action asChild ref={ref} {...props}>
      <Button variant={variant} size={size} className={className}>
        {children}
      </Button>
    </AlertDialogPrimitive.Action>
  );
});

const AlertDialogCancel = forwardRef(function AlertDialogCancel(
  { children, className, variant = "outline", size = "default", ...props },
  ref,
) {
  return (
    <AlertDialogPrimitive.Cancel asChild ref={ref} {...props}>
      <Button variant={variant} size={size} className={className}>
        {children}
      </Button>
    </AlertDialogPrimitive.Cancel>
  );
});

export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
};
