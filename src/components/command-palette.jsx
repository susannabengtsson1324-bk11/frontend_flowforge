import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command.jsx";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./ui/sheet.jsx";

const TEXT = {
  en: {
    title: "Quick actions",
    description: "Search and run an action.",
    search: "Search actions",
    placeholder: "Search actions...",
    empty: "No actions found.",
    group: "Actions",
    openDashboard: "Open dashboard",
    adjustCapital: "Adjust capital",
    viewLoanChart: "View loan chart",
  },
  sv: {
    title: "Snabbåtgärder",
    description: "Sök efter och kör en åtgärd.",
    search: "Sök åtgärder",
    placeholder: "Sök åtgärder...",
    empty: "Inga åtgärder hittades.",
    group: "Åtgärder",
    openDashboard: "Öppna översikten",
    adjustCapital: "Justera kapital",
    viewLoanChart: "Visa lånediagram",
  },
};

/** Ctrl+K palette: search and run a quick action. */
export default function CommandPalette({
  open,
  onOpenChange,
  language = "en",
  onOpenDashboard,
  onAdjustCapital,
  onViewLoanChart,
}) {
  const text = TEXT[language] ?? TEXT.en;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="top" className="cmd-sheet">
        <SheetHeader className="sr-only">
          <SheetTitle>{text.title}</SheetTitle>
          <SheetDescription>{text.description}</SheetDescription>
        </SheetHeader>

        <Command className="cmd-sheet__command">
          <CommandInput
            aria-label={text.search}
            placeholder={text.placeholder}
          />
          <CommandList>
            <CommandEmpty>{text.empty}</CommandEmpty>
            <CommandGroup heading={text.group}>
              <CommandItem onSelect={onOpenDashboard}>
                {text.openDashboard}
              </CommandItem>
              <CommandItem onSelect={onAdjustCapital}>
                {text.adjustCapital}
              </CommandItem>
              <CommandItem onSelect={onViewLoanChart}>
                {text.viewLoanChart}
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </SheetContent>
    </Sheet>
  );
}
