import * as React from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import { ExamplePanel } from "./example-panel.jsx";
import { useIsMobile } from "./mobile-panel.jsx";
import { Button } from "./button.jsx";

const joinClasses = (...classes) => classes.filter(Boolean).join(" ");

const AlertDialog = AlertDialogPrimitive.Root;
const AlertDialogTrigger = AlertDialogPrimitive.Trigger;
const AlertDialogPortal = AlertDialogPrimitive.Portal;

const AlertDialogOverlay = React.forwardRef(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Overlay
    ref={ref}
    className={joinClasses("ff-alert-overlay", className)}
    {...props}
  />
));
AlertDialogOverlay.displayName = "AlertDialogOverlay";

const AlertDialogContent = React.forwardRef(function AlertDialogContent(
  { className, showExamplePanel = false, children, ...props },
  ref,
) {
  const isMobile = useIsMobile();

  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Content
        ref={ref}
        className={joinClasses(
          "ff-alert-content",
          isMobile && "ff-alert-content--mobile",
          className,
        )}
        {...props}
      >
        {children}
        {showExamplePanel && <ExamplePanel />}
      </AlertDialogPrimitive.Content>
    </AlertDialogPortal>
  );
});
AlertDialogContent.displayName = "AlertDialogContent";

const AlertDialogHeader = ({ className, ...props }) => (
  <div className={joinClasses("ff-alert-header", className)} {...props} />
);
AlertDialogHeader.displayName = "AlertDialogHeader";

const AlertDialogFooter = ({ className, ...props }) => (
  <div className={joinClasses("ff-alert-footer", className)} {...props} />
);
AlertDialogFooter.displayName = "AlertDialogFooter";

const AlertDialogTitle = React.forwardRef(({ className, ...props }, ref) => (
  <AlertDialogPrimitive.Title
    ref={ref}
    className={joinClasses("ff-alert-title", className)}
    {...props}
  />
));
AlertDialogTitle.displayName = "AlertDialogTitle";

const AlertDialogDescription = React.forwardRef(
  ({ className, ...props }, ref) => (
    <AlertDialogPrimitive.Description
      ref={ref}
      className={joinClasses("ff-alert-description", className)}
      {...props}
    />
  ),
);
AlertDialogDescription.displayName = "AlertDialogDescription";

const AlertDialogAction = React.forwardRef(function AlertDialogAction(
  {
    children,
    className = "",
    variant = "destructive",
    size = "default",
    ...props
  },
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
AlertDialogAction.displayName = "AlertDialogAction";

const AlertDialogCancel = React.forwardRef(function AlertDialogCancel(
  { children, className = "", variant = "outline", size = "default", ...props },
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
AlertDialogCancel.displayName = "AlertDialogCancel";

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
