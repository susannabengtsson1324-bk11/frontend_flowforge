import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "../../lib/utils.js";

const Slider = React.forwardRef(
  (
    { className, trackClassName, rangeClassName, thumbClassName, ...props },
    ref,
  ) => (
    <SliderPrimitive.Root
      ref={ref}
      className={cn("slider", className)}
      {...props}
    >
      <SliderPrimitive.Track className={cn("slider__track", trackClassName)}>
        <SliderPrimitive.Range
          className={cn("slider__range", rangeClassName)}
          style={{ backgroundColor: "var(--accent-color, #00ff66)" }}
        />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb className={cn("slider__thumb", thumbClassName)} />
    </SliderPrimitive.Root>
  ),
);

Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
