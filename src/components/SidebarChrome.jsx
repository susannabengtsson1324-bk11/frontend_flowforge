import { useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./UI/sheet.jsx";
import { Sidebar, SidebarTrigger, useSidebar } from "./UI/sb_menubar--top.jsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "./UI/tooltip.jsx";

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
export function SidebarShell({ mobile, children }) {
  const { open, setOpen } = useSidebar();

  if (!mobile) {
    return <Sidebar collapsible="icon">{children}</Sidebar>;
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="left" className="sidebar-sheet">
        <SheetHeader className="sr-only">
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription>Workspace settings and menus.</SheetDescription>
        </SheetHeader>
        {children}
      </SheetContent>
    </Sheet>
  );
}

/** Semicircle tab on the sidebar edge that opens and closes it. */
export function SidebarEdgeTrigger({ mobile }) {
  const { open } = useSidebar();
  const left = mobile
    ? "0px"
    : open
      ? "calc(16rem - 1px)"
      : "calc(3.5rem - 1px)";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <SidebarTrigger
          className={`group fixed top-1/2 z-50 -translate-y-1/2 overflow-visible rounded-l-none rounded-r-full border border-l-0 border-[#ff6610]/80 bg-black/90 p-0 shadow-[0_0_12px_rgba(255,102,16,0.35)] hover:bg-[#ff6610]/15 ${mobile ? "h-12 w-8" : "h-8 w-4"}`}
          style={{ left }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 18 24"
            className="h-6 w-4"
            fill="none"
          >
            <path
              d="M6 3 A9 9 0 0 1 6 21"
              fill="rgb(255 102 16 / 15%)"
              stroke="#ff6610"
              strokeWidth="2"
            />
            <path
              d={open ? "M12 9 9 12l3 3" : "M9 9l3 3-3 3"}
              stroke="#ff6610"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </SidebarTrigger>
      </TooltipTrigger>
      <TooltipContent side="right">
        {open ? "Close sidebar" : "Open sidebar"}
      </TooltipContent>
    </Tooltip>
  );
}
