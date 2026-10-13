import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";

import { cn } from "../../lib/utils.js";
import { toggleVariants } from "./toggle.jsx";

const ToggleGroupContext = React.createContext({
  variant: undefined,
  size: undefined,
});

const ToggleGroup = React.forwardRef(
  (
    {
      className,
      variant,
      size,
      children,
      type = "single",
      onValueChange,
      ...props
    },
    ref,
  ) => (
    <ToggleGroupPrimitive.Root
      ref={ref}
      type={type}
      className={cn("toggle-group", className)}
      onValueChange={
        type === "single" && onValueChange
          ? (value) => value && onValueChange(value)
          : onValueChange
      }
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  ),
);
ToggleGroup.displayName = ToggleGroupPrimitive.Root.displayName;

const ToggleGroupItem = React.forwardRef(
  ({ className, children, variant, size, ...props }, ref) => {
    const context = React.useContext(ToggleGroupContext);

    return (
      <ToggleGroupPrimitive.Item
        ref={ref}
        className={toggleVariants({
          variant: context.variant ?? variant,
          size: context.size ?? size,
          className,
        })}
        {...props}
      >
        {children}
      </ToggleGroupPrimitive.Item>
    );
  },
);
ToggleGroupItem.displayName = ToggleGroupPrimitive.Item.displayName;

export { ToggleGroup, ToggleGroupItem };
