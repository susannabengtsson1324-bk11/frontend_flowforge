import * as React from "react";

const Breadcrumb = React.forwardRef(function Breadcrumb(
  { className = "", ...props },
  ref,
) {
  return (
    <nav
      ref={ref}
      aria-label="Breadcrumb"
      className={`breadcrumb ${className}`.trim()}
      {...props}
    />
  );
});

const BreadcrumbList = React.forwardRef(function BreadcrumbList(
  { className = "", ...props },
  ref,
) {
  return (
    <ol
      ref={ref}
      className={`breadcrumb__list ${className}`.trim()}
      {...props}
    />
  );
});

const BreadcrumbItem = React.forwardRef(function BreadcrumbItem(
  { className = "", ...props },
  ref,
) {
  return (
    <li
      ref={ref}
      className={`breadcrumb__item ${className}`.trim()}
      {...props}
    />
  );
});

const BreadcrumbLink = React.forwardRef(function BreadcrumbLink(
  { className = "", ...props },
  ref,
) {
  return (
    <a
      ref={ref}
      className={`breadcrumb__link ${className}`.trim()}
      {...props}
    />
  );
});

const BreadcrumbPage = React.forwardRef(function BreadcrumbPage(
  { className = "", ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      aria-current="page"
      className={`breadcrumb__page ${className}`.trim()}
      {...props}
    />
  );
});

function BreadcrumbSeparator({
  children = "›",
  className = "",
  ...props
}) {
  return (
    <li
      aria-hidden="true"
      className={`breadcrumb__separator ${className}`.trim()}
      {...props}
    >
      {children}
    </li>
  );
}

function BreadcrumbEllipsis({ className = "", ...props }) {
  return (
    <span
      aria-hidden="true"
      className={`breadcrumb__ellipsis ${className}`.trim()}
      {...props}
    >
      …
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};