import * as React from "react";
import { cn } from "../../lib/utils.js";

const SidebarContext = React.createContext(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);

  if (!context) {
    throw new Error("Sidebar components must be used inside SidebarProvider.");
  }

  return context;
}

const SidebarProvider = React.forwardRef(
  (
    {
      className,
      children,
      defaultOpen = true,
      mobile = false,
      open: controlledOpen,
      onOpenChange,
      ...props
    },
    ref,
  ) => {
    const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
    const open = controlledOpen ?? uncontrolledOpen;

    const setOpen = React.useCallback(
      (nextOpen) => {
        const value =
          typeof nextOpen === "function" ? nextOpen(open) : nextOpen;

        if (controlledOpen === undefined) {
          setUncontrolledOpen(value);
        }

        onOpenChange?.(value);
      },
      [controlledOpen, onOpenChange, open],
    );

    return (
      <SidebarContext.Provider value={{ open, setOpen }}>
        <div
          ref={ref}
          data-slot="sidebar-provider"
          // The space for the collapsed sidebar is set in CSS (index.css)
          // through this attribute, so no inline style is needed.
          data-collapsed={!open && !mobile}
          className={cn("flex min-h-screen w-full", className)}
          {...props}
        >
          {children}
        </div>
      </SidebarContext.Provider>
    );
  },
);
SidebarProvider.displayName = "SidebarProvider";

const Sidebar = React.forwardRef(
  ({ className, children, collapsible, ...props }, ref) => {
    const { open } = useSidebar();
    const collapsed = collapsible === "icon" && !open;

    return (
      <aside
        ref={ref}
        data-slot="sidebar"
        data-collapsed={collapsed}
        aria-label="Sidebar"
        className={cn(
          "flex shrink-0 flex-col overflow-hidden border-r transition-[width] duration-200",
          collapsed && "fixed left-0 top-0 z-40 h-screen",
          className,
        )}
        {...props}
      >
        {children}
      </aside>
    );
  },
);
Sidebar.displayName = "Sidebar";

const SidebarInset = React.forwardRef(({ className, ...props }, ref) => (
  <main
    ref={ref}
    data-slot="sidebar-inset"
    className={cn("min-w-0 flex-1", className)}
    {...props}
  />
));
SidebarInset.displayName = "SidebarInset";

const SidebarTrigger = React.forwardRef(
  ({ className, onClick, children, ...props }, ref) => {
    const { open, setOpen } = useSidebar();

    return (
      <button
        ref={ref}
        type="button"
        data-slot="sidebar-trigger"
        aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
        aria-expanded={open}
        className={cn(
          "inline-flex items-center justify-center rounded p-2",
          className,
        )}
        onClick={(event) => {
          onClick?.(event);
          setOpen((current) => !current);
        }}
        {...props}
      >
        {children ?? <span aria-hidden="true">{open ? "‹" : "›"}</span>}
      </button>
    );
  },
);
SidebarTrigger.displayName = "SidebarTrigger";

const SidebarHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="sidebar-header"
    className={cn("flex items-center gap-2 p-2", className)}
    {...props}
  />
));
SidebarHeader.displayName = "SidebarHeader";

const SidebarContent = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="sidebar-content"
    className={cn("flex-1 overflow-y-auto overflow-x-hidden", className)}
    {...props}
  />
));
SidebarContent.displayName = "SidebarContent";

const SidebarFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="sidebar-footer"
    className={cn("mt-auto p-2", className)}
    {...props}
  />
));
SidebarFooter.displayName = "SidebarFooter";

const SidebarGroup = React.forwardRef(({ className, ...props }, ref) => (
  <section
    ref={ref}
    data-slot="sidebar-group"
    className={cn("px-2 py-2", className)}
    {...props}
  />
));
SidebarGroup.displayName = "SidebarGroup";

const SidebarGroupLabel = React.forwardRef(({ className, ...props }, ref) => (
  // A label, not a heading: the sidebar comes before the page's h1 in the
  // document, so an h2 here would break the heading order.
  <p
    ref={ref}
    data-slot="sidebar-group-label"
    className={cn("px-2 py-1", className)}
    {...props}
  />
));
SidebarGroupLabel.displayName = "SidebarGroupLabel";

const SidebarGroupContent = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="sidebar-group-content"
    className={cn(className)}
    {...props}
  />
));
SidebarGroupContent.displayName = "SidebarGroupContent";

const SidebarMenu = React.forwardRef(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    data-slot="sidebar-menu"
    className={cn("flex flex-col gap-1", className)}
    {...props}
  />
));
SidebarMenu.displayName = "SidebarMenu";

const SidebarMenuItem = React.forwardRef(({ className, ...props }, ref) => (
  <li
    ref={ref}
    data-slot="sidebar-menu-item"
    className={cn(className)}
    {...props}
  />
));
SidebarMenuItem.displayName = "SidebarMenuItem";

const SidebarMenuButton = React.forwardRef(
  ({ asChild = false, className, children, ...props }, ref) => {
    const classes = cn(
      "flex w-full items-center rounded-md px-2 py-2 text-left hover:bg-muted",
      className,
    );

    if (asChild) {
      const child = React.Children.only(children);

      return React.cloneElement(child, {
        ...props,
        ref,
        className: cn(classes, child.props.className),
      });
    }

    return (
      <button
        ref={ref}
        type="button"
        data-slot="sidebar-menu-button"
        className={classes}
        {...props}
      >
        {children}
      </button>
    );
  },
);
SidebarMenuButton.displayName = "SidebarMenuButton";

const SidebarSeparator = React.forwardRef(({ className, ...props }, ref) => (
  <hr
    ref={ref}
    data-slot="sidebar-separator"
    className={cn("my-2 border-t", className)}
    {...props}
  />
));
SidebarSeparator.displayName = "SidebarSeparator";

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};
