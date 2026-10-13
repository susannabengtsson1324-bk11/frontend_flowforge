import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";

// Moved above its first use (it worked before, but only by timing).
const cn = (...classes) => classes.filter(Boolean).join(" ");

const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef(function DialogOverlay(
  { className, ...props },
  ref,
) {
  return (
    <DialogPrimitive.Overlay
      ref={ref}
      className={cn("dialog-overlay", className)}
      {...props}
    />
  );
});

// closeLabel: text for the close button, read by screen readers.
// Pass it in the current language, e.g. closeLabel={t.close}.
const DialogContent = React.forwardRef(function DialogContent(
  { className, children, size = "md", closeLabel = "Close", ...props },
  ref,
) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={cn("dialog-content", `dialog-content--${size}`, className)}
        {...props}
      >
        {children}
        <DialogPrimitive.Close className="dialog-close">
          <X size={16} aria-hidden="true" />
          <span className="sr-only">{closeLabel}</span>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPortal>
  );
});

const DialogHeader = ({ className, ...props }) => (
  <div className={cn("dialog-header", className)} {...props} />
);

const DialogFooter = ({ className, ...props }) => (
  <div className={cn("dialog-footer", className)} {...props} />
);

const DialogTitle = React.forwardRef(function DialogTitle(
  { className, ...props },
  ref,
) {
  return (
    <DialogPrimitive.Title
      ref={ref}
      className={cn("dialog-title", className)}
      {...props}
    />
  );
});

const DialogDescription = React.forwardRef(function DialogDescription(
  { className, ...props },
  ref,
) {
  return (
    <DialogPrimitive.Description
      ref={ref}
      className={cn("dialog-description", className)}
      {...props}
    />
  );
});

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
