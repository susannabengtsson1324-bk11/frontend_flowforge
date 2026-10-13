import { useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./UI/sheet.jsx";
import { Sidebar, SidebarTrigger, useSidebar } from "./UI/sidebar.jsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "./UI/tooltip.jsx";

const TEXT = {
  en: {
    title: "Navigation",
    description: "Workspace settings and menus.",
    close: "Close sidebar",
    open: "Open sidebar",
  },
  sv: {
    title: "Navigering",
    description: "Inställningar och menyer för arbetsytan.",
    close: "Stäng sidofältet",
    open: "Öppna sidofältet",
  },
};

/** Collapses the sidebar on phones and expands it on desktop when the window crosses 768px. */
export function SidebarBreakpointSync({ mobile }) {
  const { setOpen } = useSidebar();

  useEffect(() => {
    setOpen(!mobile);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobile]);

  return null;
}

/** Renders the sidebar inline on desktop and inside a left sheet on mobile. */
export function SidebarShell({ mobile, language = "en", children }) {
  const { open, setOpen } = useSidebar();
  const text = TEXT[language] ?? TEXT.en;

  if (!mobile) {
    return <Sidebar collapsible="icon">{children}</Sidebar>;
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="left" className="sidebar-sheet">
        <SheetHeader className="sr-only">
          <SheetTitle>{text.title}</SheetTitle>
          <SheetDescription>{text.description}</SheetDescription>
        </SheetHeader>
        {children}
      </SheetContent>
    </Sheet>
  );
}

/** Semicircle tab on the sidebar edge that opens and closes it. */
export function SidebarEdgeTrigger({ mobile, language = "en" }) {
  const { open } = useSidebar();
  const text = TEXT[language] ?? TEXT.en;

  // The position is chosen with a class, so no inline style is needed.
  const position = mobile
    ? "sidebar-edge--mobile"
    : open
      ? "sidebar-edge--open"
      : "sidebar-edge--collapsed";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <SidebarTrigger
          className={`sidebar-edge ${position}`}
          aria-label={open ? text.close : text.open}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 18 24"
            className="sidebar-edge__icon"
            fill="none"
          >
            <path className="sidebar-edge__shape" d="M6 3 A9 9 0 0 1 6 21" />
            <path
              className="sidebar-edge__arrow"
              d={open ? "M12 9 9 12l3 3" : "M9 9l3 3-3 3"}
            />
          </svg>
        </SidebarTrigger>
      </TooltipTrigger>
      <TooltipContent side="right">
        {open ? text.close : text.open}
      </TooltipContent>
    </Tooltip>
  );
}
