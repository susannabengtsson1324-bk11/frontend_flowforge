import { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./UI/collapsible.jsx";

function SidebarSection({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="sb__section">
      <CollapsibleTrigger asChild>
        <button type="button" className="sb__trigger" aria-expanded={open}>
          <span>{title}</span>
          <span aria-hidden="true">{open ? "▾" : "▸"}</span>
        </button>
      </CollapsibleTrigger>
      <CollapsibleContent className="sb__content">
        {children}
      </CollapsibleContent>
    </Collapsible>
  );
}

export default SidebarSection;
