import * as React from "react";
import * as TogglePrimitive from "@radix-ui/react-toggle";

import { cn } from "../../lib/utils.js";

function toggleVariants({
  variant = "default",
  size = "default",
  className,
} = {}) {
  return cn(
    "toggle",
    variant !== "default" && `toggle--${variant}`,
    size !== "default" && `toggle--${size}`,
    className,
  );
}

const Toggle = React.forwardRef(
  ({ className, variant, size, ...props }, ref) => (
    <TogglePrimitive.Root
      ref={ref}
      className={toggleVariants({ variant, size, className })}
      {...props}
    />
  ),
);
Toggle.displayName = TogglePrimitive.Root.displayName;

export { Toggle, toggleVariants };
