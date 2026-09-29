import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check, ChevronRight, Circle } from "lucide-react";

const fontFamily = '"Literaturnaya", sans-serif';
const fontWeight = 400;

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function Box({ css = {}, style, children, ...props }) {
  return (
    <div
      {...props}
      style={{
        width: "100%",
        minWidth: 0,
        boxSizing: "border-box",
        backgroundColor:
          css.backgroundColor === "surface" ? "#111" : css.backgroundColor,
        padding: css.padding === "medium" ? "16px" : css.padding,
        borderRadius:
          css.borderRadius === "medium" ? "8px" : css.borderRadius,
        fontFamily,
        fontWeight,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Button({ children, type = "button", style, ...props }) {
  return (
    <button
      type={type}
      {...props}
      style={{
        maxWidth: "100%",
        minHeight: "30px",
        fontFamily,
        fontWeight,
        ...style,
      }}
    >
      {children}
    </button>
  );
}

export function Menu({ trigger, children, ...props }) {
  return (
    <DropdownMenuPrimitive.Root {...props}>
      <DropdownMenuPrimitive.Trigger asChild>
        {trigger}
      </DropdownMenuPrimitive.Trigger>

      <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content
          align="end"
          sideOffset={4}
          style={{
            zIndex: 1000,
            minWidth: "7rem",
            maxWidth: "calc(100vw - 1.5rem)",
            padding: "0.25rem",
            overflow: "hidden",
            color: "#fff",
            backgroundColor: "#111",
            border: "0.5px solid rgba(245, 245, 240, 0.6)",
            borderRadius: "4px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.4)",
            fontFamily,
            fontWeight,
            fontSize: "0.8rem",
          }}
        >
          {children}
        </DropdownMenuPrimitive.Content>
      </DropdownMenuPrimitive.Portal>
    </DropdownMenuPrimitive.Root>
  );
}

export function MenuGroup({ title, children }) {
  return (
    <DropdownMenuPrimitive.Group style={{ marginBottom: "0.25rem" }}>
      {title && (
        <DropdownMenuPrimitive.Label
          style={{
            display: "block",
            padding: "0.25rem 0.3rem",
            color: "#00ff66",
            fontSize: "0.75rem",
            fontWeight,
          }}
        >
          {title}
        </DropdownMenuPrimitive.Label>
      )}

      {children}
    </DropdownMenuPrimitive.Group>
  );
}

export function MenuDivider() {
  return (
    <DropdownMenuPrimitive.Separator
      style={{
        height: "1px",
        margin: "0.5rem 0",
        backgroundColor: "rgba(255, 255, 255, 0.2)",
      }}
    />
  );
}

export function MenuItem({
  id,
  children,
  onAction,
  disabled = false,
  style,
  onSelect,
  ...props
}) {
  return (
    <DropdownMenuPrimitive.Item
      {...props}
      disabled={disabled}
      onSelect={(event) => {
        onSelect?.(event);
        onAction?.(id);
      }}
      style={{
        display: "flex",
        alignItems: "center",
        width: "100%",
        minHeight: "32px",
        padding: "0.25rem 0.3rem",
        color: "#fff",
        background: "transparent",
        border: 0,
        borderRadius: "3px",
        textAlign: "left",
        fontFamily,
        fontWeight,
        fontSize: "0.8rem",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        outline: "none",
        ...style,
      }}
    >
      {children}
    </DropdownMenuPrimitive.Item>
  );
}

export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
export const DropdownMenuContent = DropdownMenuPrimitive.Content;
export const DropdownMenuPortal = DropdownMenuPrimitive.Portal;
export const DropdownMenuGroup = DropdownMenuPrimitive.Group;
export const DropdownMenuSub = DropdownMenuPrimitive.Sub;
export const DropdownMenuRadioGroup =
  DropdownMenuPrimitive.RadioGroup;

export const DropdownMenuLabel = DropdownMenuPrimitive.Label;
export const DropdownMenuSeparator = DropdownMenuPrimitive.Separator;

export const DropdownMenuSubTrigger = React.forwardRef(function SubTrigger(
  { className, children, ...props },
  ref,
) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      ref={ref}
      {...props}
      className={cn(className)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "0.375rem 0.5rem",
        outline: "none",
      }}
    >
      {children}
      <ChevronRight size={16} style={{ marginLeft: "auto" }} />
    </DropdownMenuPrimitive.SubTrigger>
  );
});

export const DropdownMenuSubContent =
  DropdownMenuPrimitive.SubContent;

export const DropdownMenuCheckboxItem =
  DropdownMenuPrimitive.CheckboxItem;

export const DropdownMenuRadioItem =
  DropdownMenuPrimitive.RadioItem;

export function DropdownMenuShortcut({ className, ...props }) {
  return (
    <span
      className={cn(className)}
      style={{
        marginLeft: "auto",
        fontSize: "0.7rem",
        opacity: 0.6,
      }}
      {...props}
    />
  );
}

export function DropdownMenuCheckIcon() {
  return <Check size={16} />;
}

export function DropdownMenuCircleIcon() {
  return <Circle size={8} fill="currentColor" />;
}