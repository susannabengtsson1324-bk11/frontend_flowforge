import * as React from "react";
import { cn } from "../../lib/utils.js";

const Progress = React.forwardRef(
  ({ className, value = 0, max = 100, ...props }, ref) => {
    const safe = Math.min(max, Math.max(0, Number.isFinite(value) ? value : 0));

    return (
      <progress
        ref={ref}
        className={cn("progress", className)}
        value={safe}
        max={max}
        {...props}
      >
        {Math.round((safe / max) * 100)}%
      </progress>
    );
  },
);

Progress.displayName = "Progress";

export { Progress };
