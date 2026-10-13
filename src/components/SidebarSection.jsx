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

// `id` is the key used for remembering open/closed. It stays the same when the
// language changes, while `title` is the translated text shown to the user.
function SidebarSection({ id, title, defaultOpen = false, children }) {
  const storageKey = id ?? title;
  const [open, setOpen] = useState(() => readStored(storageKey, defaultOpen));

  const handleOpenChange = (next) => {
    setOpen(next);
    try {
      window.localStorage.setItem(
        STORAGE_PREFIX + storageKey,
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
      className="sidebar__section"
    >
      <CollapsibleTrigger className="sidebar__trigger">
        <span>{title}</span>
        <ChevronRight className="sidebar__chevron" aria-hidden="true" />
      </CollapsibleTrigger>
      <CollapsibleContent className="sidebar__content">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}

export default SidebarSection;
