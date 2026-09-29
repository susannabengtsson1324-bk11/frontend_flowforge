import * as React from "react";

const variants = {
  default: "button--default",
  destructive: "button--destructive",
  outline: "button--outline",
  secondary: "button--secondary",
  ghost: "button--ghost",
  link: "button--link",
};

const sizes = {
  default: "button--default-size",
  sm: "button--sm",
  lg: "button--lg",
  icon: "button--icon",
};

function buttonVariants({ variant = "default", size = "default" } = {}) {
  return `ui-button ${variants[variant] ?? variants.default} ${sizes[size] ?? sizes.default}`;
}

const Button = React.forwardRef(function Button(
  {
    className = "",
    variant = "default",
    size = "default",
    type = "button",
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={`${buttonVariants({ variant, size })} ${className}`.trim()}
      {...props}
    />
  );
});

export { Button, buttonVariants };

