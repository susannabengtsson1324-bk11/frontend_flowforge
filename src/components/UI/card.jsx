import { forwardRef } from "react";
const Card = forwardRef(({ className = "", ...props }, ref) => (
  <div ref={ref} className={`flowforge-card ${className}`.trim()} {...props} />
));
Card.displayName = "Card";

const CardHeader = forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`flowforge-card__header ${className}`.trim()}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = forwardRef(({ className = "", ...props }, ref) => (
  <h3
    ref={ref}
    className={`flowforge-card__title ${className}`.trim()}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = forwardRef(({ className = "", ...props }, ref) => (
  <p
    ref={ref}
    className={`flowforge-card__description ${className}`.trim()}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`flowforge-card__content ${className}`.trim()}
    {...props}
  />
));
CardContent.displayName = "CardContent";

const CardFooter = forwardRef(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={`flowforge-card__footer ${className}`.trim()}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
};
