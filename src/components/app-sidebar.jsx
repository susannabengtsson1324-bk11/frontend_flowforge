import { NOTES_MAX } from "../lib/scenario-notes.js";
import { Button } from "./ui/button.jsx";
import { Image } from "./ui/image.jsx";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./ui/breadcrumbs.jsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select.jsx";
import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarSeparator,
} from "./ui/sidebar.jsx";
import { Switch } from "./ui/switch.jsx";
import { Textarea } from "./ui/textarea.jsx";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group.jsx";
import { FieldHint } from "./ui/form.jsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip.jsx";
import SidebarCalendar from "./sidebar-calendar.jsx";
import SidebarSection from "./sidebar-section.jsx";

import FlowForgeWordmark from "../assets/flowforge-wordmark.svg";
import InvestmentImage from "../assets/logotype-3.svg";

const TEXT = {
  en: {
    scrollTop: "Scroll to top",
    wordmarkAlt: "FlowForge wordmark",
    logotypeAlt: "FlowForge logotype",
    workspace: "Workspace",
    personal: "Personal Settings",
    languageSettings: "Language Settings",
    currencySettings: "Currency Settings",
    showGrid: "Show grid",
    density: "Density",
    comfortable: "Comfortable",
    compact: "Compact",
    calendar: "Calendar",
    saveSettings: "Save settings",
    scenarios: "Scenarios",
    capitalPlanning: "Capital Planning",
    cashFlowAnalysis: "Cash Flow Analysis",
    resources: "Resources",
    loanChart: "Loan Chart",
    help: "Help",
    notes: "Scenario notes",
    notesPlaceholder: "Add notes...",
    notesHint: "Saved in this browser.",
    logout: "Logout",
    dashboard: "Dashboard",
  },
  sv: {
    scrollTop: "Scrolla till toppen",
    wordmarkAlt: "FlowForge ordmärke",
    logotypeAlt: "FlowForge logotyp",
    workspace: "Arbetsyta",
    personal: "Personliga inställningar",
    languageSettings: "Språkinställningar",
    currencySettings: "Valutainställningar",
    showGrid: "Visa rutnät",
    density: "Täthet",
    comfortable: "Bekväm",
    compact: "Kompakt",
    calendar: "Kalender",
    saveSettings: "Spara inställningar",
    scenarios: "Scenarier",
    capitalPlanning: "Kapitalplanering",
    cashFlowAnalysis: "Kassaflödesanalys",
    resources: "Resurser",
    loanChart: "Lånediagram",
    help: "Hjälp",
    notes: "Scenarioanteckningar",
    notesPlaceholder: "Lägg till anteckningar...",
    notesHint: "Sparas i webbläsaren.",
    logout: "Logga ut",
    dashboard: "Översikt",
  },
};

export default function AppSidebar({
  language = "en",
  onLanguageChange,
  currency,
  onCurrencyChange,
  showGrid,
  onShowGridChange,
  viewDensity,
  onViewDensityChange,
  period,
  onPeriodChange,
  locatedAt,
  onSaveSettings,
  onOpenCapitalPlanning,
  onOpenWorkspace,
  notes,
  onNotesChange,
  onLogout,
}) {
  const text = TEXT[language] ?? TEXT.en;

  function scrollToTop() {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }

  function handleLogout(event) {
    event.preventDefault();
    onLogout();
  }

  return (
    <>
      <SidebarHeader className="sidebar__header">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              aria-label={text.scrollTop}
              onClick={scrollToTop}
              className="sidebar__logo-button"
            >
              <Image
                src={FlowForgeWordmark}
                alt={text.wordmarkAlt}
                width={240}
                height={40}
                className="sidebar__logo"
              />
            </button>
          </TooltipTrigger>
          <TooltipContent side="bottom">{text.scrollTop}</TooltipContent>
        </Tooltip>
      </SidebarHeader>

      <SidebarContent className="sidebar">
        <SidebarGroup>
          <SidebarGroupLabel className="sidebar__workspace">
            {text.workspace}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarSection id="personal" title={text.personal} defaultOpen>
              <label className="sidebar__field">
                <span>{text.languageSettings}</span>
                <Select value={language} onValueChange={onLanguageChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="sv">Svenska</SelectItem>
                  </SelectContent>
                </Select>
              </label>

              <label className="sidebar__field">
                <span>{text.currencySettings}</span>
                <Select value={currency} onValueChange={onCurrencyChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SEK">SEK</SelectItem>
                    <SelectItem value="USD">USD</SelectItem>
                    <SelectItem value="EUR">EUR</SelectItem>
                  </SelectContent>
                </Select>
              </label>

              <label className="sidebar__switch-row">
                <span>{text.showGrid}</span>
                <Switch checked={showGrid} onCheckedChange={onShowGridChange} />
              </label>

              <div className="sidebar__field">
                <span id="density-label">{text.density}</span>
                <ToggleGroup
                  variant="outline"
                  size="sm"
                  aria-labelledby="density-label"
                  value={viewDensity}
                  onValueChange={(value) => value && onViewDensityChange(value)}
                >
                  <ToggleGroupItem value="comfortable">
                    {text.comfortable}
                  </ToggleGroupItem>
                  <ToggleGroupItem value="compact">
                    {text.compact}
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>

              <span className="sidebar__field-label sidebar__calendar-label">
                {text.calendar}
              </span>
              <SidebarCalendar
                range={period}
                onChange={onPeriodChange}
                locale={language}
                focusDate={locatedAt}
              />

              <Button
                type="button"
                variant="outline"
                size="sm"
                className="sidebar__save"
                onClick={onSaveSettings}
              >
                {text.saveSettings}
              </Button>
            </SidebarSection>

            <SidebarSection id="scenarios" title={text.scenarios}>
              <nav className="sidebar__nav" aria-label={text.scenarios}>
                <a
                  className="sidebar__link"
                  href="#capital-studio-sections"
                  onClick={onOpenCapitalPlanning}
                >
                  {text.capitalPlanning}
                </a>
                <a
                  className="sidebar__link"
                  href="#capital"
                  onClick={() => onOpenWorkspace("valuation")}
                >
                  {text.cashFlowAnalysis}
                </a>
              </nav>
            </SidebarSection>

            <SidebarSection id="resources" title={text.resources}>
              <nav className="sidebar__nav" aria-label={text.resources}>
                <a
                  className="sidebar__link"
                  href="#capital"
                  onClick={() => onOpenWorkspace("loan")}
                >
                  {text.loanChart}
                </a>
                <a className="sidebar__link" href="#help">
                  {text.help}
                </a>
              </nav>
            </SidebarSection>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="sidebar__workspace">
            {text.notes}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <div className="sidebar__notes-wrap hint-field">
              <Textarea
                id="sidebar-scenario-notes"
                aria-label={text.notes}
                aria-describedby="sidebar-notes-hint"
                placeholder={text.notesPlaceholder}
                rows={3}
                maxLength={NOTES_MAX}
                value={notes}
                onChange={(event) => onNotesChange(event.target.value)}
                className="sidebar__notes"
              />
              <span className="sidebar__notes-count">
                {notes.length} / {NOTES_MAX}
              </span>
              <FieldHint id="sidebar-notes-hint">{text.notesHint}</FieldHint>
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarSeparator />
        <Breadcrumb className="sidebar__breadcrumb">
          <Image
            src={InvestmentImage}
            alt={text.logotypeAlt}
            width={24}
            height={24}
            className="sidebar__logotype"
          />
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/login" onClick={handleLogout}>
                {text.logout}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{text.dashboard}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </SidebarFooter>
    </>
  );
}
