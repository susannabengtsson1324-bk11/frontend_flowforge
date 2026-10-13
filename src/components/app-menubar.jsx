import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "./ui/menu-bar.jsx";

const TEXT = {
  en: {
    nav: "Application menu",
    menubar: "File and view menus",
    file: "File",
    scenario: "Scenario",
    newScenario: "New scenario",
    saveScenario: "Save scenario",
    export: "Export",
    view: "View",
    showGrid: "Show grid",
    density: "Density",
    comfortable: "Comfortable",
    compact: "Compact",
    actions: "Actions",
  },
  sv: {
    nav: "Programmeny",
    menubar: "Fil- och visningsmenyer",
    file: "Arkiv",
    scenario: "Scenario",
    newScenario: "Nytt scenario",
    saveScenario: "Spara scenario",
    export: "Exportera",
    view: "Visa",
    showGrid: "Visa rutnät",
    density: "Täthet",
    comfortable: "Bekväm",
    compact: "Kompakt",
    actions: "Åtgärder",
  },
};

// Keeps a checkbox/radio menu open after it is chosen.
function keepOpen(event) {
  event.preventDefault();
}

/** File / View / Actions menu bar at the top of the sidebar. */
export default function AppMenubar({
  language = "en",
  showGrid,
  onShowGridChange,
  viewDensity,
  onViewDensityChange,
  commandOpen,
  onOpenCommands,
  onNewScenario,
  onSaveScenario,
  onExportCsv,
  onExportJson,
}) {
  const text = TEXT[language] ?? TEXT.en;

  function handleActionsKeyDown(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onOpenCommands();
    }
  }

  return (
    <nav className="sidebar__menubar-row" aria-label={text.nav}>
      <Menubar
        aria-label={text.menubar}
        className="sidebar__menubar sidebar__menubar--top"
      >
        <MenubarMenu>
          <MenubarTrigger>{text.file}</MenubarTrigger>
          <MenubarContent className="sidebar__menu-content">
            <MenubarLabel>{text.scenario}</MenubarLabel>
            <MenubarItem onSelect={onNewScenario}>
              {text.newScenario}
            </MenubarItem>
            <MenubarItem onSelect={onSaveScenario}>
              {text.saveScenario}
            </MenubarItem>
            <MenubarSeparator />
            <MenubarSub>
              <MenubarSubTrigger>{text.export}</MenubarSubTrigger>
              <MenubarSubContent className="sidebar__menu-content">
                <MenubarItem onSelect={onExportCsv}>CSV</MenubarItem>
                <MenubarItem onSelect={onExportJson}>JSON</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger>{text.view}</MenubarTrigger>
          <MenubarContent className="sidebar__menu-content">
            <MenubarCheckboxItem
              checked={showGrid}
              onCheckedChange={onShowGridChange}
              onSelect={keepOpen}
            >
              {text.showGrid}
            </MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarLabel>{text.density}</MenubarLabel>
            <MenubarRadioGroup
              value={viewDensity}
              onValueChange={onViewDensityChange}
            >
              <MenubarRadioItem value="comfortable" onSelect={keepOpen}>
                {text.comfortable}
              </MenubarRadioItem>
              <MenubarRadioItem value="compact" onSelect={keepOpen}>
                {text.compact}
              </MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          {/* Opens the command palette instead of a dropdown. */}
          <MenubarTrigger
            onPointerDown={(event) => {
              event.preventDefault();
              onOpenCommands();
            }}
            onKeyDown={handleActionsKeyDown}
            aria-haspopup="dialog"
            aria-expanded={commandOpen}
          >
            {text.actions}
          </MenubarTrigger>
        </MenubarMenu>
      </Menubar>
    </nav>
  );
}
