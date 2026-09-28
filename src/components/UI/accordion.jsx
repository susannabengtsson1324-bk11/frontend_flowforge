import React, {
  createContext,
  forwardRef,
  useContext,
  useId,
  useState,
} from "react";
import { ChevronDown } from "lucide-react";

const AccordionContext = createContext(null);
const AccordionItemContext = createContext(null);

function Accordion({
  children,
  type = "single",
  defaultValue,
  value,
  onValueChange,
  collapsible = false,
  className = "",
}) {
  const isControlled = value !== undefined;

  const [internalValue, setInternalValue] = useState(
    defaultValue ?? (type === "multiple" ? [] : ""),
  );

  const currentValue = isControlled ? value : internalValue;

  const setCurrentValue = (nextValue) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }

    onValueChange?.(nextValue);
  };

  const isOpen = (itemValue) =>
    type === "multiple"
      ? currentValue.includes(itemValue)
      : currentValue === itemValue;

  const toggleItem = (itemValue) => {
    if (type === "multiple") {
      const nextValue = isOpen(itemValue)
        ? currentValue.filter((item) => item !== itemValue)
        : [...currentValue, itemValue];

      setCurrentValue(nextValue);
      return;
    }

    if (isOpen(itemValue)) {
      if (collapsible) {
        setCurrentValue("");
      }
      return;
    }

    setCurrentValue(itemValue);
  };

  return (
    <AccordionContext.Provider value={{ isOpen, toggleItem }}>
      <div className={className}>{children}</div>
    </AccordionContext.Provider>
  );
}

const AccordionItem = forwardRef(
  ({ value, className = "", children, ...props }, ref) => {
    const contentId = useId();

    return (
      <AccordionItemContext.Provider value={{ value, contentId }}>
        <div
          ref={ref}
          className={`border-b border-border ${className}`}
          {...props}
        >
          {children}
        </div>
      </AccordionItemContext.Provider>
    );
  },
);

AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = forwardRef(
  ({ className = "", children, ...props }, ref) => {
    const { isOpen, toggleItem } = useContext(AccordionContext);
    const { value } = useContext(AccordionItemContext);
    const triggerId = useId();
    const contentId = `${triggerId}-content`;
    const open = isOpen(value);

    return (
      <h3 className="m-0 flex">
        <button
          ref={ref}
          type="button"
          id={triggerId}
          aria-expanded={open}
          aria-controls={contentId}
          className={`flex w-full items-center justify-between py-4 text-left text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-color ${className}`}
          onClick={() => toggleItem(value)}
          {...props}
        >
          <span>{children}</span>

          <ChevronDown
            aria-hidden="true"
            className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>
      </h3>
    );
  },
);

AccordionTrigger.displayName = "AccordionTrigger";

const AccordionContent = forwardRef(
  ({ className = "", children, ...props }, ref) => {
    const { isOpen } = useContext(AccordionContext);
    const { value } = useContext(AccordionItemContext);
    const open = isOpen(value);
    const contentId = useId();

    return (
      <div
        ref={ref}
        id={contentId}
        role="region"
        hidden={!open}
        className={`overflow-hidden text-sm text-muted-foreground ${
          open ? "pb-4" : ""
        } ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  },
);

AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
