import * as React from "react";
import { cn } from "../../lib/utils.js";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const Meter = React.forwardRef(
  (
    {
      className,
      value = 0,
      min = 0,
      max = 100,
      low,
      high,
      optimum,
      children,
      ...props
    },
    ref,
  ) => {
    const safe = clamp(Number.isFinite(value) ? value : min, min, max);

    return (
      <meter
        ref={ref}
        className={cn("meter", className)}
        value={safe}
        min={min}
        max={max}
        low={low}
        high={high}
        optimum={optimum}
        {...props}
      >
        {children ?? `${safe.toFixed(1)} of ${max}`}
      </meter>
    );
  },
);

Meter.displayName = "Meter";

export { Meter };
