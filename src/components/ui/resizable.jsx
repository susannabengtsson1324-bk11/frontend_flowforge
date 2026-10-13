import { GripHorizontal } from "lucide-react";
import { Group, Panel, Separator } from "react-resizable-panels";
import { cn } from "../../lib/utils.js";

const ResizablePanelGroup = ({ className, ...props }) => (
  <Group className={cn("resizable-group", className)} {...props} />
);

const ResizablePanel = ({ className, ...props }) => (
  <Panel className={cn("resizable-panel", className)} {...props} />
);

const ResizableHandle = ({ withHandle, className, ...props }) => (
  <Separator className={cn("resizable-handle", className)} {...props}>
    {withHandle && (
      <span className="resizable-handle__grip">
        <GripHorizontal size={14} aria-hidden="true" />
      </span>
    )}
  </Separator>
);

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };
