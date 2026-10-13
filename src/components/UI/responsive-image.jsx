import * as React from "react";
import { cn } from "../../lib/utils.js";

const ResponsiveImage = React.forwardRef(
  (
    {
      src,
      className,
      style,
      aspectRatio,
      fittingType = "cover",
      focalPoint,
      ...imageProps
    },
    ref,
  ) => (
    <span
      className={cn("relative inline-block overflow-hidden", className)}
      style={{ aspectRatio, ...style }}
    >
      <img
        ref={ref}
        src={src}
        className="block h-full w-full"
        style={{
          objectFit: fittingType === "fit" ? "contain" : "cover",
          objectPosition: focalPoint
            ? `${focalPoint.x}% ${focalPoint.y}%`
            : undefined,
        }}
        {...imageProps}
      />
    </span>
  ),
);

ResponsiveImage.displayName = "ResponsiveImage";

export { ResponsiveImage };
