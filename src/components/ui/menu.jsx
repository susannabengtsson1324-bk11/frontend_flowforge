import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { Check, ChevronDown, ChevronRight, Circle } from "lucide-react";

const fontFamily = "'Fredoka', sans-serif";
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
        borderRadius: css.borderRadius === "medium" ? "8px" : css.borderRadius,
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
        minHeight: "44px",
        padding: "0.5rem 0.3rem",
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
  const triggerWithFont = React.isValidElement(trigger)
    ? React.cloneElement(trigger, {
        style: {
          ...trigger.props.style,
          fontFamily,
          fontWeight,
        },
      })
    : trigger;

  return (
    <DropdownMenuPrimitive.Root {...props}>
      <DropdownMenuPrimitive.Trigger asChild>
        {triggerWithFont}
      </DropdownMenuPrimitive.Trigger>

      <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content
          className="utility-rail-menu-content"
          align="end"
          sideOffset={4}
          style={{
            zIndex: 1000,
            minWidth: "7rem",
            maxWidth: "calc(100vw - 1.5rem)",
            maxHeight:
              "var(--radix-dropdown-menu-content-available-height, calc(100vh - 1rem))",
            minHeight: "44px",
            padding: "0.25rem",
            overflowX: "hidden",
            overflowY: "auto",
            overscrollBehavior: "contain",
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

export function MenuGroup({ title, tooltip, children }) {
  return (
    <DropdownMenuPrimitive.Group
      style={{ marginBottom: "0.25rem", fontFamily, fontWeight }}
    >
      {title && (
        <DropdownMenuPrimitive.Label
          title={tooltip}
          style={{
            display: "block",
            padding: "0.25rem 0.3rem",
            color: "#00ff66",
            fontFamily,
            fontWeight,
            fontSize: "0.8rem",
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
        ...style,
        display: "flex",
        alignItems: "center",
        width: "100%",
        minHeight: "44px",
        padding: "0.5rem 0.3rem",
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
export const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;
export const DropdownMenuLabel = DropdownMenuPrimitive.Label;
export const DropdownMenuSeparator = DropdownMenuPrimitive.Separator;
export const DropdownMenuSubContent = DropdownMenuPrimitive.SubContent;
export const DropdownMenuCheckboxItem = DropdownMenuPrimitive.CheckboxItem;
export const DropdownMenuRadioItem = DropdownMenuPrimitive.RadioItem;

export const DropdownMenuSubTrigger = React.forwardRef(function SubTrigger(
  { className, children, style, ...props },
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
        fontFamily,
        fontWeight,
        ...style,
      }}
    >
      {children}
      <ChevronRight size={16} style={{ marginLeft: "auto" }} />
    </DropdownMenuPrimitive.SubTrigger>
  );
});

DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";

export function DropdownMenuShortcut({ className, style, ...props }) {
  return (
    <span
      className={cn(className)}
      style={{
        marginLeft: "auto",
        fontSize: "0.7rem",
        opacity: 0.6,
        fontFamily,
        ...style,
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

const AccordionContext = React.createContext(null);
const AccordionItemContext = React.createContext(null);

export function Accordion({
  children,
  type = "single",
  defaultValue,
  value,
  onValueChange,
  collapsible = false,
  className = "",
  style,
  ...props
}) {
  const [internalValue, setInternalValue] = React.useState(
    defaultValue ?? (type === "multiple" ? [] : ""),
  );
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const setCurrentValue = (nextValue) => {
    if (!isControlled) setInternalValue(nextValue);
    onValueChange?.(nextValue);
  };

  const isOpen = (itemValue) =>
    type === "multiple"
      ? currentValue.includes(itemValue)
      : currentValue === itemValue;

  const toggleItem = (itemValue) => {
    if (type === "multiple") {
      setCurrentValue(
        isOpen(itemValue)
          ? currentValue.filter((item) => item !== itemValue)
          : [...currentValue, itemValue],
      );
      return;
    }

    if (isOpen(itemValue)) {
      if (collapsible) setCurrentValue("");
      return;
    }

    setCurrentValue(itemValue);
  };

  return (
    <AccordionContext.Provider value={{ isOpen, toggleItem }}>
      <div
        {...props}
        className={cn("Dropdown-accordion", className)}
        style={{ fontFamily, fontWeight, ...style }}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export const AccordionItem = React.forwardRef(function AccordionItem(
  { value, className = "", children, ...props },
  ref,
) {
  const contentId = React.useId();
  const triggerId = React.useId();

  return (
    <AccordionItemContext.Provider value={{ value, contentId, triggerId }}>
      <div
        ref={ref}
        {...props}
        className={cn("border-b border-border", className)}
        style={{ fontFamily, ...props.style }}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
});

export const AccordionTrigger = React.forwardRef(function AccordionTrigger(
  { className = "", children, style, onClick, ...props },
  ref,
) {
  const { isOpen, toggleItem } = React.useContext(AccordionContext);
  const { value, contentId, triggerId } =
    React.useContext(AccordionItemContext);
  const open = isOpen(value);

  return (
    <h3 className="m-0 flex">
      <button
        ref={ref}
        {...props}
        type="button"
        id={triggerId}
        aria-expanded={open}
        aria-controls={contentId}
        className={cn("Dropdown-accordion__trigger", className)}
        style={{
          display: "flex",
          width: "100%",
          minHeight: "44px",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0.5rem 0.3rem",
          color: "#00ff66",
          background: "transparent",
          border: 0,
          borderRadius: "3px",
          textAlign: "left",
          fontFamily,
          fontWeight,
          fontSize: "0.8rem",
          cursor: "pointer",
          ...style,
        }}
        onClick={(event) => {
          toggleItem(value);
          onClick?.(event);
        }}
      >
        <span>{children}</span>
        <ChevronDown
          aria-hidden="true"
          size={16}
          style={{
            flexShrink: 0,
            color: "currentColor",
            transform: open ? "rotate(180deg)" : undefined,
            transition: "transform 200ms",
          }}
        />
      </button>
    </h3>
  );
});

export const AccordionContent = React.forwardRef(function AccordionContent(
  { className = "", children, style, ...props },
  ref,
) {
  const { isOpen } = React.useContext(AccordionContext);
  const { value, contentId, triggerId } =
    React.useContext(AccordionItemContext);
  const open = isOpen(value);

  return (
    <div
      ref={ref}
      {...props}
      id={contentId}
      role="region"
      aria-labelledby={triggerId}
      hidden={!open}
      className={cn("Dropdown-accordion__content", className)}
      style={{
        padding: open ? "0 0.3rem 0.6rem" : 0,
        color: "#fff",
        fontFamily,
        fontWeight,
        fontSize: "0.8rem",
        ...style,
      }}
    >
      {children}
    </div>
  );
});
