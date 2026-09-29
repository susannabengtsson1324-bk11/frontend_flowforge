import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useState,
} from "react";
import { Command as CommandPrimitive } from "cmdk";

const joinClasses = (...classes) => classes.filter(Boolean).join(" ");

const Command = forwardRef(function Command(
  { className = "", ...props },
  ref,
) {
  return (
    <CommandPrimitive
      ref={ref}
      className={joinClasses("flowforge-command", className)}
      {...props}
    />
  );
});

Command.displayName = "Command";

const CommandDialog = ({ open, onOpenChange, children, ...props }) => {
  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onOpenChange?.(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div
      className="flowforge-command-dialog"
      role="dialog"
      aria-modal="true"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onOpenChange?.(false);
        }
      }}
      {...props}
    >
      <Command className="flowforge-command-dialog__content">
        {children}
      </Command>
    </div>
  );
};

const CommandInput = forwardRef(function CommandInput(
  { className = "", ...props },
  ref,
) {
  return (
    <div className="flowforge-command__input-wrapper">
      <span aria-hidden="true">⌕</span>
      <CommandPrimitive.Input
        ref={ref}
        className={joinClasses("flowforge-command__input", className)}
        {...props}
      />
    </div>
  );
});

const CommandList = forwardRef(function CommandList(
  { className = "", ...props },
  ref,
) {
  return (
    <CommandPrimitive.List
      ref={ref}
      className={joinClasses("flowforge-command__list", className)}
      {...props}
    />
  );
});

const CommandEmpty = forwardRef(function CommandEmpty(
  { className = "", ...props },
  ref,
) {
  return (
    <CommandPrimitive.Empty
      ref={ref}
      className={joinClasses("flowforge-command__empty", className)}
      {...props}
    />
  );
});

const CommandGroup = forwardRef(function CommandGroup(
  { className = "", ...props },
  ref,
) {
  return (
    <CommandPrimitive.Group
      ref={ref}
      className={joinClasses("flowforge-command__group", className)}
      {...props}
    />
  );
});

const CommandSeparator = forwardRef(function CommandSeparator(
  { className = "", ...props },
  ref,
) {
  return (
    <CommandPrimitive.Separator
      ref={ref}
      className={joinClasses("flowforge-command__separator", className)}
      {...props}
    />
  );
});

const CommandItem = forwardRef(function CommandItem(
  { className = "", ...props },
  ref,
) {
  return (
    <CommandPrimitive.Item
      ref={ref}
      className={joinClasses("flowforge-command__item", className)}
      {...props}
    />
  );
});

const CommandShortcut = ({ className = "", ...props }) => (
  <span
    className={joinClasses("flowforge-command__shortcut", className)}
    {...props}
  />
);

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
};