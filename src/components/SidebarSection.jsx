import { useState } from "react";
import { ChevronRight } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./UI/collapsible.jsx";


const STORAGE_PREFIX = "flowforge:sidebar-section:";

function readStored(key, fallback) {
  try {
    const stored = window.localStorage.getItem(STORAGE_PREFIX + key);
    return stored === null ? fallback : stored === "open";
  } catch {
    return fallback;
  }
}

function SidebarSection({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(() => readStored(title, defaultOpen));

  const handleOpenChange = (next) => {
    setOpen(next);
    try {
      window.localStorage.setItem(
        STORAGE_PREFIX + title,
        next ? "open" : "closed",
      );
    } catch {
      // Storage can be blocked; the section still works for this visit.
    }
  };

  return (
    <Collapsible
      open={open}
      onOpenChange={handleOpenChange}
      className="sb__section"
    >
      <CollapsibleTrigger className="sb__trigger">
        <span>{title}</span>
        <ChevronRight className="sb__chevron" aria-hidden="true" />
      </CollapsibleTrigger>
      <CollapsibleContent className="sb__content">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}

export default SidebarSection;
