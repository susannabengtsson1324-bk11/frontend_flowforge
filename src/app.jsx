import { lazy, Suspense, useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";
import { Toaster } from "./components/UI/sonner.jsx";
import { useIsMobile } from "./components/hooks/use-mobile.jsx";
import { useGoldRates } from "./components/hooks/use-gold-rates.jsx";
import LocationDialog, {
  GEO_ANSWERED_KEY,
} from "./components/LocationDialog.jsx";

import {
  buildCashflowRows,
  datedFilename,
  exportCSV,
  exportJSON,
} from "./lib/excelExports.js";
import { resetPassword } from "./lib/authApi.js";
import {
  readSignedIn,
  readUser,
  writeSignedIn,
  writeUser,
} from "./lib/authSession.js";
import { safeReturnTo } from "./lib/authReturnTo.js";
import { fmtPct } from "./lib/finance.js";
import { LOAN_PRESETS } from "./lib/loanPresets.js";
import { NOTES_MAX, readNotes, writeNotes } from "./lib/scenarioNotes.js";

import { Button } from "./components/UI/button.jsx";
import { Image } from "./components/UI/Image.jsx";
import { Switch } from "./components/UI/switch.jsx";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "./components/UI/tooltip.jsx";
import { ToggleGroup, ToggleGroupItem } from "./components/UI/togglegroup.jsx";
import { Textarea } from "./components/UI/textarea.jsx";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./components/UI/breadcrumbs.jsx";
import { Card } from "./components/UI/card.jsx";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "./components/UI/command.jsx";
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
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "./components/UI/menue-bar.jsx";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./components/UI/resizable.jsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/UI/select.jsx";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "./components/UI/sheet.jsx";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./components/UI/tabs.jsx";
import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarSeparator,
} from "./components/UI/sb_menubar--top.jsx";

import AppBranding from "./components/AppBranding.jsx";
import CashFlowTimeline from "./components/CashFlowTimeline.jsx";
import CashflowSchedule from "./components/CashflowSchedule.jsx";
import DashboardMenu from "./components/DashboardMenu.jsx";
import DataTable from "./components/datatable.jsx";
import GoldCurrencyStrip from "./components/GoldCurrencyStrip.jsx";
import HeroHeader from "./components/HeroHeader.jsx";
import InvestmentAllocation from "./components/InvestmentAllocation.jsx";
import NewScenarioDialog from "./components/NewScenarioDialog.jsx";
import NpvAlertStrip from "./components/NpvAlertStrip.jsx";
import ParameterConsole from "./components/ParameterConsole.jsx";
import RequestBuilder from "./components/requestbuilder.jsx";
import ScenarioSummary from "./components/ScenarioSummary.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import SectionFallback from "./components/SectionFallback.jsx";
import SidebarCalendar from "./components/SidebarCalendar.jsx";
import {
  SidebarBreakpointSync,
  SidebarEdgeTrigger,
  SidebarShell,
} from "./components/SidebarChrome.jsx";
import SidebarSection from "./components/SidebarSection.jsx";
import SpreadsheetGrid from "./components/SpreadsheetGrid.jsx";
import UtilityRail from "./components/UtilityRail.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import LogIn from "./pages/LogIn.jsx";
import PageNotFound from "./pages/PageNotFound.jsx";
import Register from "./pages/Register.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";

import FlowForgeWordmark from "./assets/FlowForgeWordmark.svg";
import InvestmentImage from "./assets/Logotype-3.svg";
import TechnologyGreenLinesBackground from "./assets/technology-green-lines-background.jpg";

const ValuationMatrix = lazy(() => import("./components/ValuationMatrix.jsx"));
const LoanWorkbench = lazy(() => import("./components/LoanWorkbench.jsx"));
const LoanSpotlight = lazy(() => import("./components/LoanSpotlight.jsx"));
const CapitalStudio = lazy(() => import("./components/CapitalStudio.jsx"));

const HERO_SCENARIO = {
  subtitle: "Evaluate investment decisions",
  description: "Explore how timing and compounding affect capital.",
};

const DEFAULT_LOAN = {
  principal: 250000,
  annualRate: 0.055,
  years: 20,
  frequency: 12,
};

const SCENARIO_TABS = [
  { key: "corporate-ma", name: "Corporate M&A" },
  { key: "personal-annuity", name: "Personal Annuity" },
  { key: "continuous-compounding", name: "Continuous compounding" },
];

const WORKSPACE_TABS = [
  { value: "valuation", label: "Valuation Lab" },
  { value: "loan", label: "Loan Workbench" },
  { value: "spotlight", label: "Loan Spotlight" },
  { value: "studio", label: "Capital Studio" },
];

const makeId = () => crypto.randomUUID();

function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isMobile = useIsMobile();
  const goldRates = useGoldRates();

  // Session
  const [signedIn, setSignedIn] = useState(readSignedIn);
  const [user, setUser] = useState(readUser);

  // Workspace and view settings
  const [language, setLanguage] = useState("en");
  const [currency, setCurrency] = useState("SEK");
  const [showGrid, setShowGrid] = useState(false);
  const [viewDensity, setViewDensity] = useState("comfortable");
  const [commandOpen, setCommandOpen] = useState(false);
  const [newScenarioOpen, setNewScenarioOpen] = useState(false);
  const [activeScenarioKey, setActiveScenarioKey] = useState("corporate-ma");
  const [activeWorkspace, setActiveWorkspace] = useState("loan");
  const [activeStudioSection, setActiveStudioSection] = useState("overview");
  const [period, setPeriod] = useState({ start: null, end: null });

  // Location prompt (shown once after login) and the timestamp it returns
  const [locationOpen, setLocationOpen] = useState(false);
  const [locatedAt, setLocatedAt] = useState(null);

  // Scenario data
  const [params, setParams] = useState({
    discountRate: 0.05,
    taxRate: 0.25,
    inflation: 0.02,
    riskPremium: 0.03,
    frequency: 12,
    compounding: "discrete",
  });
  const [selectedLoan, setSelectedLoan] = useState(
    () => LOAN_PRESETS[0] ?? null,
  );
  const [notes, setNotes] = useState(readNotes);
  const [cashflows, setCashflows] = useState(() => [
    { id: makeId(), t: 0, amount: -10000 },
    { id: makeId(), t: 5, amount: 2500 },
    { id: makeId(), t: 10, amount: 15000 },
  ]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editDraft, setEditDraft] = useState({ t: "", amount: "" });
  const [mockPayments, setMockPayments] = useState([]);

  useEffect(() => {
    writeNotes(notes);
  }, [notes]);

  useEffect(() => {
    writeSignedIn(signedIn);
  }, [signedIn]);

  useEffect(() => {
    writeUser(user);
  }, [user]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const handleCreateScenario = (scenario) => {
    setCurrency(scenario.currency);
    if (scenario.notes) setNotes(scenario.notes);
  };

  // Opens the location dialog once per browser, right after login/registration.
  const promptForLocation = () => {
    let answered = false;
    try {
      answered = localStorage.getItem(GEO_ANSWERED_KEY) === "1";
    } catch {
      // Storage can be blocked; treat as not answered.
    }
    if (!answered) setLocationOpen(true);
  };

  const annualRate = Number(params.discountRate) || 0;
  const isContinuous = params.compounding === "continuous";
  const periodsPerYear =
    Number.isFinite(params.frequency) && params.frequency > 0
      ? params.frequency
      : 1;

  const heroEar = isContinuous
    ? Math.exp(annualRate) - 1
    : Math.pow(1 + annualRate / periodsPerYear, periodsPerYear) - 1;

  const heroNpvValue = cashflows.reduce((total, flow) => {
    const amount = Number(flow.amount) || 0;
    const time = Number(flow.t) || 0;

    const discountFactor = isContinuous
      ? Math.exp(-annualRate * time)
      : Math.pow(1 + annualRate / periodsPerYear, -periodsPerYear * time);

    return total + amount * discountFactor;
  }, 0);

  const isDashboardPage = pathname === "/";
  const isLoginPage = pathname === "/login";
  const isRegisterPage = pathname === "/register";
  const isForgotPasswordPage = pathname === "/forgot-password";
  const isResetPasswordPage = pathname === "/reset-password";

  const handleSaveScenario = () => {
    toast.success("Scenario saved", {
      description: "Your changes have been saved.",
    });
  };

  const handleExportJSON = () => {
    exportJSON("flowforge-scenario.json", {
      params,
      cashflows,
      notes,
      loan: selectedLoan ?? DEFAULT_LOAN,
    });
  };

  const handleExportExcel = () => {
    exportCSV(
      datedFilename("flowforge-cashflows", "csv"),
      buildCashflowRows(cashflows, params.discountRate, language),
    );
    toast.success(language === "sv" ? "CSV exporterad" : "CSV exported");
  };

  const handleEditCashflow = (index) => {
    setEditDraft({
      t: String(cashflows[index].t),
      amount: String(cashflows[index].amount),
    });
    setEditingIndex(index);
  };

  const handleSaveCashflow = (event) => {
    event.preventDefault();
    const t = Number(editDraft.t);
    const amount = Number(editDraft.amount);
    if (!Number.isFinite(t) || t < 0 || !Number.isFinite(amount)) return;

    setCashflows((rows) =>
      rows
        .map((row, i) => (i === editingIndex ? { ...row, t, amount } : row))
        .sort((a, b) => a.t - b.t),
    );
    setEditingIndex(null);
    toast.success("Cash flow updated");
  };

  const handleAddCashflow = () => {
    const taken = new Set(cashflows.map((row) => row.t));
    let t = 0;
    while (taken.has(t)) t += 1;

    const sorted = [...cashflows, { id: makeId(), t, amount: 0 }].sort(
      (a, b) => a.t - b.t,
    );
    setCashflows(sorted);
    setEditDraft({ t: String(t), amount: "0" });
    setEditingIndex(sorted.findIndex((row) => row.t === t));
  };

  const handleDuplicateCashflow = (index) => {
    setCashflows((rows) => {
      const source = rows[index];
      if (!source) return rows;

      const taken = new Set(rows.map((row) => row.t));
      let t = source.t + 1;
      while (taken.has(t)) t += 1;

      return [...rows, { ...source, id: makeId(), t }].sort(
        (a, b) => a.t - b.t,
      );
    });

    toast.success("Cash flow duplicated");
  };

  const handleDeleteCashflow = (index) => {
    setCashflows((rows) => rows.filter((_, i) => i !== index));
    toast.success("Cash flow deleted");
  };

  const initialInvestmentAmount = Math.abs(
    Number(cashflows.find((flow) => Number(flow.t) === 0)?.amount) || 0,
  );

  const navigateFromCommand = (workspace, targetId) => {
    setActiveWorkspace(workspace);
    setCommandOpen(false);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    });
  };

  const handleMockPayment = (payment) => {
    setMockPayments((payments) => [...payments, { ...payment, id: makeId() }]);
  };

  useEffect(() => {
    if (activeWorkspace === "studio" && activeStudioSection === "overview") {
      document.getElementById("capital-studio-sections")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [activeWorkspace, activeStudioSection]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (isRegisterPage) {
    return (
      <Register
        onRegister={(nextUser) => {
          setUser(nextUser);
          setSignedIn(true);
          promptForLocation();
          navigate(safeReturnTo(), { replace: true });
        }}
        onBackToLogin={() => navigate("/login", { replace: true })}
      />
    );
  }

  if (isResetPasswordPage) {
    return <ResetPassword onResetPassword={resetPassword} />;
  }

  if (isForgotPasswordPage) {
    return <ForgotPassword onBackToLogin={() => navigate("/login")} />;
  }

  if (!isDashboardPage && !isLoginPage) {
    return <PageNotFound language={language} />;
  }

  const cashflowTimeline = (
    <CashFlowTimeline
      cashflows={cashflows}
      setCashflows={setCashflows}
      rate={annualRate}
      compounding={params.compounding}
      maxT={Math.max(10, ...cashflows.map((flow) => Number(flow.t) || 0))}
    />
  );

  const cashflowSpreadsheet = (
    <SpreadsheetGrid
      cashflows={cashflows}
      showGrid={showGrid}
      viewDensity={viewDensity}
      setCashflows={setCashflows}
      params={params}
      marketRates={{
        apr: annualRate,
        compoundingPerYear: periodsPerYear,
      }}
    />
  );

  if (isLoginPage || !signedIn) {
    return (
      <LogIn
        onLogin={(nextUser) => {
          setUser(nextUser);
          setSignedIn(true);
          promptForLocation();
        }}
        onForgotPassword={() => navigate("/forgot-password")}
      />
    );
  }

  return (
    <SidebarProvider
      mobile={isMobile}
      defaultOpen={!window.matchMedia("(max-width: 767px)").matches}
    >
      <ScrollToTop />
      <Toaster theme="dark" />
      <SidebarBreakpointSync mobile={isMobile} />

      <SidebarShell mobile={isMobile}>
        <div className="sb__menubar-row">
          <Menubar
            aria-label="Application menu"
            className="sb__menubar sb__menubar--top"
          >
            <MenubarMenu>
              <MenubarTrigger>File</MenubarTrigger>
              <MenubarContent className="sb__menu-content">
                <MenubarLabel>Scenario</MenubarLabel>
                <MenubarItem onSelect={() => setNewScenarioOpen(true)}>
                  New scenario <MenubarShortcut>Ctrl+N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem onSelect={handleSaveScenario}>
                  Save scenario <MenubarShortcut>Ctrl+S</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarSub>
                  <MenubarSubTrigger>Export</MenubarSubTrigger>
                  <MenubarSubContent className="sb__menu-content">
                    <MenubarItem onSelect={handleExportExcel}>CSV</MenubarItem>
                    <MenubarItem onSelect={handleExportJSON}>JSON</MenubarItem>
                  </MenubarSubContent>
                </MenubarSub>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu>
              <MenubarTrigger>View</MenubarTrigger>
              <MenubarContent className="sb__menu-content">
                <MenubarCheckboxItem
                  checked={showGrid}
                  onCheckedChange={setShowGrid}
                  onSelect={(event) => event.preventDefault()}
                >
                  Show grid
                </MenubarCheckboxItem>
                <MenubarSeparator />
                <MenubarLabel>Density</MenubarLabel>
                <MenubarRadioGroup
                  value={viewDensity}
                  onValueChange={setViewDensity}
                >
                  <MenubarRadioItem
                    value="comfortable"
                    onSelect={(event) => event.preventDefault()}
                  >
                    Comfortable
                  </MenubarRadioItem>
                  <MenubarRadioItem
                    value="compact"
                    onSelect={(event) => event.preventDefault()}
                  >
                    Compact
                  </MenubarRadioItem>
                </MenubarRadioGroup>
              </MenubarContent>
            </MenubarMenu>

            <MenubarMenu>
              <MenubarTrigger
                onPointerDown={(event) => {
                  event.preventDefault();
                  setCommandOpen(true);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setCommandOpen(true);
                  }
                }}
                aria-haspopup="dialog"
                aria-expanded={commandOpen}
              >
                Actions
              </MenubarTrigger>
            </MenubarMenu>
          </Menubar>
        </div>

        <SidebarHeader className="flex-row items-center justify-start px-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                aria-label="Scroll to top"
                onClick={() =>
                  window.scrollTo({ top: 0, left: 0, behavior: "smooth" })
                }
                className="mr-auto cursor-pointer border-0 bg-transparent p-0"
              >
                <Image
                  src={FlowForgeWordmark}
                  alt="FlowForge"
                  width={240}
                  height={40}
                  className="h-10 w-48 object-contain object-left"
                />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Scroll to top</TooltipContent>
          </Tooltip>
        </SidebarHeader>

        <SidebarContent className="sb">
          <SidebarGroup>
            <SidebarGroupLabel className="sb__workspace">
              Workspace
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarSection title="Personal Settings" defaultOpen>
                <label className="sb__field">
                  <span>Language Settings</span>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="sv">Svenska</SelectItem>
                    </SelectContent>
                  </Select>
                </label>

                <label className="sb__field">
                  <span>Currency Settings</span>
                  <Select value={currency} onValueChange={setCurrency}>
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

                <label className="sb__switch-row">
                  <span>Show grid</span>
                  <Switch checked={showGrid} onCheckedChange={setShowGrid} />
                </label>

                <div className="sb__field">
                  <span id="density-label">Density</span>
                  <ToggleGroup
                    variant="outline"
                    size="sm"
                    aria-labelledby="density-label"
                    value={viewDensity}
                    onValueChange={setViewDensity}
                  >
                    <ToggleGroupItem value="comfortable">
                      Comfortable
                    </ToggleGroupItem>
                    <ToggleGroupItem value="compact">Compact</ToggleGroupItem>
                  </ToggleGroup>
                </div>

                <span className="sb__field-label sb__calendar-label">
                  Calendar
                </span>
                <SidebarCalendar
                  range={period}
                  onChange={setPeriod}
                  locale={language}
                  focusDate={locatedAt}
                />

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="sb__save"
                  onClick={handleSaveScenario}
                >
                  Save settings
                </Button>
              </SidebarSection>

              <SidebarSection title="Scenarios">
                <a
                  className="sb__link"
                  href="#capital-studio-sections"
                  onClick={() => {
                    setActiveWorkspace("studio");
                    setActiveStudioSection("overview");
                  }}
                >
                  Capital Planning
                </a>
                <a className="sb__link" href="#cash-flow">
                  Cash Flow Analysis
                </a>
              </SidebarSection>

              <SidebarSection title="Resources">
                <a className="sb__link" href="#loan-chart">
                  Loan Chart
                </a>
                <a className="sb__link" href="#help">
                  Help
                </a>
              </SidebarSection>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel className="sb__workspace">
              Scenario notes
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <div className="sb__notes-wrap">
                <Textarea
                  id="sidebar-scenario-notes"
                  aria-label="Scenario notes"
                  placeholder="Add notes..."
                  rows={3}
                  maxLength={NOTES_MAX}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  className="sb__notes"
                />
                <span className="sb__notes-count" aria-live="polite">
                  {notes.length} / {NOTES_MAX}
                </span>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter>
          <SidebarSeparator />
          <Breadcrumb className="sb__breadcrumb flex items-center gap-2">
            <Image
              src={InvestmentImage}
              alt="FlowForge"
              width={24}
              height={24}
              className="h-6 w-6 shrink-0 object-contain"
            />
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="/login"
                  onClick={(event) => {
                    event.preventDefault();
                    setUser(null);
                    setSignedIn(false);
                    navigate("/login", { replace: true });
                  }}
                >
                  Logout
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Dashboard</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </SidebarFooter>
      </SidebarShell>

      <SidebarInset
        style={{
          flex: "1 1 0%",
          width: "auto",
          maxWidth: "100%",
          minWidth: 0,
          padding: "0 0.75rem 0.75rem",
          boxSizing: "border-box",
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.72), rgba(0, 0, 0, 0.82)), url(${TechnologyGreenLinesBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
        }}
      >
        <SidebarEdgeTrigger mobile={isMobile} />
        <UtilityRail
          branding={<AppBranding language={language} user={user} />}
          menu={<DashboardMenu loan={DEFAULT_LOAN} />}
          scenarios={SCENARIO_TABS}
          activeKey={activeScenarioKey}
          onSelect={setActiveScenarioKey}
          language={language}
          ticker={[{ label: "Discount rate", value: params.discountRate }]}
          onExportJSON={handleExportJSON}
          onExportExcel={handleExportExcel}
        />

        <section
          id="npv-alerts"
          aria-label="NPV alerts and compounding settings"
          className="my-4 w-full min-w-0 rounded-xl border border-border glass p-3 shadow-soft"
        >
          <div
            className="flex min-w-0 items-center gap-3 overflow-x-auto whitespace-nowrap"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            <ToggleGroup
              variant="outline"
              aria-label="Compounding mode"
              className="shrink-0"
              value={params.compounding}
              onValueChange={(mode) =>
                setParams((current) => ({
                  ...current,
                  compounding: mode,
                  frequency:
                    mode === "continuous"
                      ? Infinity
                      : current.frequency === Infinity
                        ? 1
                        : current.frequency,
                }))
              }
            >
              <ToggleGroupItem
                value="discrete"
                className="utility-rail__scenario"
              >
                Discrete
              </ToggleGroupItem>
              <ToggleGroupItem
                value="continuous"
                className="utility-rail__scenario"
              >
                Continuous
              </ToggleGroupItem>
            </ToggleGroup>

            <div className="flex shrink-0 items-center gap-3 text-[10px]">
              {[
                [
                  "EAR",
                  fmtPct(heroEar, 3),
                  "Effective annual rate: the yearly rate after compounding.",
                ],
                [
                  "APR",
                  fmtPct(annualRate, 3),
                  "Annual percentage rate: the nominal yearly rate before compounding.",
                ],
                [
                  "Rf",
                  "3.800%",
                  "Risk-free rate: the return on a risk-free investment.",
                ],
              ].map(([label, value, hint]) => (
                <Tooltip key={label}>
                  <TooltipTrigger asChild>
                    <span tabIndex={0} className="cursor-help">
                      <span className="rate-metric-label">{label}</span>{" "}
                      <strong className="rate-metric-value">{value}</strong>
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>{hint}</TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>
        </section>

        <HeroHeader
          scenario={HERO_SCENARIO}
          npvValue={heroNpvValue}
          ear={heroEar}
          compounding={isContinuous ? Infinity : periodsPerYear}
        />

        <div id="capital">
          {/* The Loan Spotlight tab shows its own gold strip at the top. */}
          {activeWorkspace !== "spotlight" && (
            <GoldCurrencyStrip
              gold={goldRates}
              amount={DEFAULT_LOAN.principal}
              currencyCode={currency}
            />
          )}
          <Tabs
            value={activeWorkspace}
            onValueChange={setActiveWorkspace}
            className="my-4 w-full min-w-0"
          >
            <div className="w-full min-w-0 rounded-xl border border-border glass p-3 shadow-soft">
              <TabsList
                aria-label="Financial workspaces"
                className="bg-transparent p-0"
              >
                {WORKSPACE_TABS.map(({ value, label }) => (
                  <TabsTrigger
                    key={value}
                    value={value}
                    className="utility-rail__scenario"
                  >
                    {label}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="valuation" className="mt-4">
                <div className="space-y-4">
                  <div className="valuation-console">
                    <ParameterConsole params={params} setParams={setParams} />
                  </div>
                  <NpvAlertStrip />
                  {isMobile ? (
                    <>
                      {cashflowTimeline}
                      {cashflowSpreadsheet}
                    </>
                  ) : (
                    <ResizablePanelGroup
                      orientation="vertical"
                      className="cf-split"
                    >
                      <ResizablePanel defaultSize="50%" minSize="25%">
                        <div className="cf-split__pane">{cashflowTimeline}</div>
                      </ResizablePanel>
                      <ResizableHandle withHandle aria-label="Resize panels" />
                      <ResizablePanel defaultSize="50%" minSize="25%">
                        <div className="cf-split__pane">
                          {cashflowSpreadsheet}
                        </div>
                      </ResizablePanel>
                    </ResizablePanelGroup>
                  )}
                  <Suspense
                    fallback={
                      <SectionFallback label="Loading valuation matrix" />
                    }
                  >
                    <ValuationMatrix
                      cashflows={cashflows}
                      params={params}
                      language={language}
                      annuity={{ n: 20, pmt: 5000, growth: 0.02 }}
                    />
                  </Suspense>
                  <CashflowSchedule
                    cashflows={cashflows}
                    language={language}
                    onAdd={handleAddCashflow}
                    onEdit={handleEditCashflow}
                    onDuplicate={handleDuplicateCashflow}
                    onDelete={handleDeleteCashflow}
                  />
                </div>
              </TabsContent>

              <TabsContent value="loan" className="mt-4">
                <div>
                  <Suspense
                    fallback={
                      <SectionFallback label="Loading loan workbench" />
                    }
                  >
                    <LoanWorkbench
                      loan={selectedLoan}
                      language={language}
                      onLoanChange={setSelectedLoan}
                    />
                  </Suspense>
                </div>
              </TabsContent>

              <TabsContent value="spotlight" className="mt-4">
                <Suspense
                  fallback={<SectionFallback label="Loading loan spotlight" />}
                >
                  <LoanSpotlight
                    loan={selectedLoan ?? DEFAULT_LOAN}
                    params={params}
                    currency={currency}
                    language={language}
                    goldRates={goldRates}
                  />
                </Suspense>
              </TabsContent>

              <TabsContent value="studio" className="mt-4">
                <ScenarioSummary
                  id="capital-studio-sections"
                  language={language}
                  section={activeStudioSection}
                  onSectionChange={setActiveStudioSection}
                  cashflows={cashflows}
                  npv={heroNpvValue}
                  loan={selectedLoan ?? DEFAULT_LOAN}
                  onOpenWorkspace={setActiveWorkspace}
                />

                <InvestmentAllocation
                  initialAmount={initialInvestmentAmount}
                  currency={currency}
                />

                <div className="mt-4">
                  <Suspense
                    fallback={
                      <SectionFallback label="Loading capital studio" />
                    }
                  >
                    <CapitalStudio
                      rate={Number(params.discountRate) || 0}
                      amount={DEFAULT_LOAN.principal}
                      language={language}
                    />
                  </Suspense>
                </div>

                <Card
                  className="lb mt-4"
                  aria-labelledby="payment-request-title"
                >
                  <header className="lb__header">
                    <span className="lb__pipe" aria-hidden="true" />
                    <h3 id="payment-request-title" className="lb__title">
                      Request funding
                    </h3>
                    <span className="lb__subtitle">Capital Studio</span>
                  </header>

                  <div className="lb__body">
                    <p className="text-sm text-muted-foreground">
                      Turn the capital needs in this plan into a payment
                      request. Submitting simulates sending a request; no
                      payment is processed.
                    </p>
                    <div className="mt-4">
                      <RequestBuilder onSend={handleMockPayment} />
                    </div>
                    <DataTable
                      payments={mockPayments}
                      period={period}
                      onClearPeriod={() =>
                        setPeriod({ start: null, end: null })
                      }
                    />
                  </div>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        <NewScenarioDialog
          open={newScenarioOpen}
          onOpenChange={setNewScenarioOpen}
          onCreate={handleCreateScenario}
        />

        <LocationDialog
          open={locationOpen}
          onOpenChange={setLocationOpen}
          language={language}
          onApply={({ language: lang, currency: cur, timestamp }) => {
            setLanguage(lang);
            setCurrency(cur);
            if (timestamp) setLocatedAt(new Date(timestamp));
          }}
        />

        <Sheet open={commandOpen} onOpenChange={setCommandOpen}>
          <SheetContent side="top" className="cmd-sheet">
            <SheetHeader className="sr-only">
              <SheetTitle>Quick actions</SheetTitle>
              <SheetDescription>Search and run an action.</SheetDescription>
            </SheetHeader>

            <Command className="cmd-sheet__command">
              <CommandInput
                aria-label="Search actions"
                placeholder="Search actions..."
              />
              <CommandList>
                <CommandEmpty>No actions found.</CommandEmpty>
                <CommandGroup heading="Actions">
                  <CommandItem
                    onSelect={() => navigateFromCommand("valuation", "capital")}
                  >
                    Open dashboard
                  </CommandItem>
                  <CommandItem
                    onSelect={() => {
                      setActiveStudioSection("overview");
                      navigateFromCommand("studio", "capital-studio-sections");
                    }}
                  >
                    Adjust capital
                  </CommandItem>
                  <CommandItem
                    onSelect={() => navigateFromCommand("loan", "capital")}
                  >
                    View loan chart
                  </CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>
          </SheetContent>
        </Sheet>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default App;
