import * as React from "react";
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import { Check, ChevronRight, Circle } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const ContextMenu = ContextMenuPrimitive.Root;
const ContextMenuTrigger = ContextMenuPrimitive.Trigger;
const ContextMenuGroup = ContextMenuPrimitive.Group;
const ContextMenuPortal = ContextMenuPrimitive.Portal;
const ContextMenuSub = ContextMenuPrimitive.Sub;
const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;

const ContextMenuSubTrigger = React.forwardRef(function ContextMenuSubTrigger(
  { className, inset, children, ...props },
  ref,
) {
  return (
    <ContextMenuPrimitive.SubTrigger
      ref={ref}
      className={cn("flowforge-context-menu__item", inset && "inset", className)}
      {...props}
    >
      {children}
      <ChevronRight size={16} style={{ marginLeft: "auto" }} />
    </ContextMenuPrimitive.SubTrigger>
  );
});

const ContextMenuSubContent = React.forwardRef(function ContextMenuSubContent(
  { className, ...props },
  ref,
) {
  return (
    <ContextMenuPrimitive.SubContent
      ref={ref}
      className={cn("flowforge-context-menu__content", className)}
      {...props}
    />
  );
});

const ContextMenuContent = React.forwardRef(function ContextMenuContent(
  { className, ...props },
  ref,
) {
  return (
    <ContextMenuPortal>
      <ContextMenuPrimitive.Content
        ref={ref}
        className={cn("flowforge-context-menu__content", className)}
        {...props}
      />
    </ContextMenuPortal>
  );
});

const ContextMenuItem = React.forwardRef(function ContextMenuItem(
  { className, inset, ...props },
  ref,
) {
  return (
    <ContextMenuPrimitive.Item
      ref={ref}
      className={cn("flowforge-context-menu__item", inset && "inset", className)}
      {...props}
    />
  );
});

const ContextMenuCheckboxItem = React.forwardRef(
  function ContextMenuCheckboxItem(
    { className, children, checked, ...props },
    ref,
  ) {
    return (
      <ContextMenuPrimitive.CheckboxItem
        ref={ref}
        checked={checked}
        className={cn("flowforge-context-menu__item checked", className)}
        {...props}
      >
        <span className="flowforge-context-menu__indicator">
          <ContextMenuPrimitive.ItemIndicator>
            <Check size={16} />
          </ContextMenuPrimitive.ItemIndicator>
        </span>
        {children}
      </ContextMenuPrimitive.CheckboxItem>
    );
  },
);

const ContextMenuRadioItem = React.forwardRef(function ContextMenuRadioItem(
  { className, children, ...props },
  ref,
) {
  return (
    <ContextMenuPrimitive.RadioItem
      ref={ref}
      className={cn("flowforge-context-menu__item checked", className)}
      {...props}
    >
      <span className="flowforge-context-menu__indicator">
        <ContextMenuPrimitive.ItemIndicator>
          <Circle size={14} fill="currentColor" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  );
});

const ContextMenuLabel = React.forwardRef(function ContextMenuLabel(
  { className, inset, ...props },
  ref,
) {
  return (
    <ContextMenuPrimitive.Label
      ref={ref}
      className={cn(
        "flowforge-context-menu__label",
        inset && "inset",
        className,
      )}
      {...props}
    />
  );
});

const ContextMenuSeparator = React.forwardRef(function ContextMenuSeparator(
  { className, ...props },
  ref,
) {
  return (
    <ContextMenuPrimitive.Separator
      ref={ref}
      className={cn("flowforge-context-menu__separator", className)}
      {...props}
    />
  );
});

const ContextMenuShortcut = ({ className, ...props }) => (
  <span
    className={cn("flowforge-context-menu__shortcut", className)}
    {...props}
  />
);

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
};