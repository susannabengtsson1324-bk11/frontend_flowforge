import { forwardRef } from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";

const Checkbox = forwardRef(function Checkbox(
  { className = "", ...props },
  ref,
) {
  return (
    <CheckboxPrimitive.Root
      ref={ref}
      className={`flowforge-checkbox ${className}`.trim()}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="flowforge-checkbox__indicator">
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          className="flowforge-checkbox__icon"
        >
          <path
            d="m3.5 8 3 3 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
});

Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox };
