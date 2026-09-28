import * as React from "react";

const Breadcrumb = React.forwardRef(function Breadcrumb(props, ref) {
  return <nav ref={ref} aria-label="Breadcrumb" {...props} />;
});

const BreadcrumbList = React.forwardRef(function BreadcrumbList(
  { style, ...props },
  ref,
) {
  return (
    <ol
      ref={ref}
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "0.5rem",
        margin: 0,
        padding: 0,
        listStyle: "none",
        fontSize: "0.8rem",
        color: "#aaa",
        ...style,
      }}
      {...props}
    />
  );
});

const BreadcrumbItem = React.forwardRef(function BreadcrumbItem(
  { style, ...props },
  ref,
) {
  return (
    <li
      ref={ref}
      style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", ...style }}
      {...props}
    />
  );
});

const BreadcrumbLink = React.forwardRef(function BreadcrumbLink(
  { style, ...props },
  ref,
) {
  return (
    <a
      ref={ref}
      style={{ color: "inherit", textDecoration: "none", ...style }}
      {...props}
    />
  );
});

const BreadcrumbPage = React.forwardRef(function BreadcrumbPage(
  { style, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      aria-current="page"
      style={{ color: "#00ff66", ...style }}
      {...props}
    />
  );
});

function BreadcrumbSeparator({ children = "›", style, ...props }) {
  return (
    <li
      aria-hidden="true"
      style={{ color: "#777", ...style }}
      {...props}
    >
      {children}
    </li>
  );
}

function BreadcrumbEllipsis({ style, ...props }) {
  return (
    <span aria-hidden="true" style={{ color: "#aaa", ...style }} {...props}>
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