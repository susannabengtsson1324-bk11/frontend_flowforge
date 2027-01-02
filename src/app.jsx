import { lazy, Suspense, useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";
import { Toaster } from "./components/ui/sonner.jsx";
import { useIsMobile } from "./components/hooks/use-mobile.js";
import { useGoldRates } from "./components/hooks/use-gold-rates.js";
import LocationDialog from "./components/location-dialog.jsx";

import {
  buildCashflowRows,
  datedFilename,
  exportCSV,
  exportJSON,
} from "./lib/excel-exports.js";
import { resetPassword } from "./lib/auth-api.js";
import { amountToInput, parseAmount } from "./lib/currency-formatter.js";
import {
  readSignedIn,
  readUser,
  writeSignedIn,
  writeUser,
} from "./lib/auth-session.js";
import { safeReturnTo } from "./lib/auth-return-to.js";
import {
  calculateNpv,
  effectiveAnnualRate,
  fmtPct,
  nextFreeYear,
  setFormatLocale,
} from "./lib/finance.js";
import { LOAN_PRESETS } from "./lib/loan-presets.js";
import { readNotes, writeNotes } from "./lib/scenario-notes.js";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "./components/ui/tooltip.jsx";
import { ToggleGroup, ToggleGroupItem } from "./components/ui/toggle-group.jsx";

import { Card } from "./components/ui/card.jsx";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./components/ui/tabs.jsx";
import { SidebarInset, SidebarProvider } from "./components/ui/sidebar.jsx";

import AppMenubar from "./components/app-menubar.jsx";
import AppSidebar from "./components/app-sidebar.jsx";
import AppBranding from "./components/app-branding.jsx";
import CommandPalette from "./components/command-palette.jsx";
import CashFlowTimeline from "./components/cash-flow-timeline.jsx";
import CashflowEditDialog from "./components/cashflow-edit-dialog.jsx";
import CashflowSchedule from "./components/cash-flow-schedule.jsx";
import DashboardMenu from "./components/dashboard-menu.jsx";
import DataTable from "./components/data-table.jsx";
import GoldCurrencyStrip from "./components/gold-currency-strip.jsx";
import HeroHeader from "./components/hero-header.jsx";
import InvestmentAllocation from "./components/investment-allocation.jsx";
import NewScenarioDialog from "./components/new-scenario-dialog.jsx";
import NpvAlertStrip from "./components/npv-alert-strip.jsx";
import ParameterConsole from "./components/parameter-console.jsx";
import RequestBuilder from "./components/request-builder.jsx";
import ScenarioSummary from "./components/scenario-summary.jsx";
import ScrollToTop from "./components/scroll-to-top.jsx";
import SectionFallback from "./components/section-fallback.jsx";

import {
  SidebarBreakpointSync,
  SidebarEdgeTrigger,
  SidebarShell,
} from "./components/sidebar-chrome.jsx";

import SpreadsheetGrid from "./components/spreadsheet-grid.jsx";
import UtilityRail from "./components/utility-rail.jsx";
import ForgotPassword from "./pages/forgot-password.jsx";
import LogIn from "./pages/login.jsx";
import PageNotFound from "./pages/page-not-found.jsx";
import Register from "./pages/register.jsx";
import ResetPassword from "./pages/reset-password.jsx";

const ValuationMatrix = lazy(() => import("./components/valuation-matrix.jsx"));
const LoanWorkbench = lazy(() => import("./components/loan-workbench.jsx"));
const LoanSpotlight = lazy(() => import("./components/loan-spotlight.jsx"));
const CapitalStudio = lazy(() => import("./components/capital-studio.jsx"));

const HERO_SCENARIO = {
  en: {
    subtitle: (
      <span className="hero__lead-line">
        Your investment journey starts <em>here</em>.
      </span>
    ),
    description:
      "Set your target annual return, adapt the investment period to your needs, and instantly see what future cash flows are worth today. FlowForge lets you explore the long-term impact of today's decisions.",
    cta: "Try it with your own numbers",
  },
  sv: {
    subtitle: (
      <span className="hero__lead-line">
        Din investeringsresa börjar <em>här</em>.
      </span>
    ),
    description:
      "Välj den årliga avkastning du siktar på, anpassa investeringsperioden efter dina behov och se direkt vad framtida kassaflöden är värda i dag. Med FlowForge utforskar du hur dagens beslut påverkar dig på lång sikt.",
    cta: "Prova med dina egna siffror",
  },
};

const DEFAULT_LOAN = {
  principal: 250000,
  annualRate: 0.055,
  years: 20,
  frequency: 12,
};

/* Placeholder risk-free rate, formatted with fmtPct like EAR and APR. */
const RISK_FREE_RATE = 0.038;

const STRINGS = {
  en: {
    scenarios: {
      "corporate-ma": "Solar panels",
      "personal-annuity": "Personal annuity",
      "continuous-compounding": "Continuous compounding",
    },
    workspaces: {
      valuation: "Valuation lab",
      loan: "Loan workbench",
      spotlight: "Loan spotlight",
      studio: "Capital studio",
    },
    ratesHeading: "Rates and compounding",
    workspacesHeading: "Workspaces",
    workspacesNav: "Financial workspaces",
    compoundingMode: "Compounding mode",
    discrete: "Discrete",
    continuous: "Continuous",
    discountRate: "Discount rate",
    discountRateHint: "Change in parameter console",
    requestTitle: "Finance the investment",
    requestIntro:
      "Need to borrow for the investment? Draft a loan request here. It's practice only: nothing is sent and no money moves.",
    loading: {
      valuation: "Loading valuation matrix",
      loan: "Loading loan workbench",
      spotlight: "Loading loan spotlight",
      studio: "Loading capital studio",
    },
    hints: {
      EAR: "Effective annual rate: the yearly rate after compounding.",
      APR: "Annual percentage rate: the nominal yearly rate before compounding.",
      Rf: "Risk-free rate: what you could earn without risk, for example on a government bond. Example value.",
    },
    footer: "© 2026 FlowForge. No real payments are processed.",
    footerNav: "Footer",
    backToCapital: "Back to capital",
    help: "Help",
  },
  sv: {
    scenarios: {
      "corporate-ma": "Solceller",
      "personal-annuity": "Privat annuitet",
      "continuous-compounding": "Kontinuerlig ränta",
    },
    workspaces: {
      valuation: "Värderingslabb",
      loan: "Lånverkstad",
      spotlight: "Lån i fokus",
      studio: "Kapitalstudio",
    },
    ratesHeading: "Räntor och ränteberäkning",
    workspacesHeading: "Arbetsytor",
    workspacesNav: "Finansiella arbetsytor",
    compoundingMode: "Ränteberäkning",
    discrete: "Diskret",
    continuous: "Kontinuerlig",
    discountRate: "Diskonteringsränta",
    discountRateHint: "Ändra i parameterkonsolen",
    requestTitle: "Finansiera investeringen",
    requestIntro:
      "Behöver du låna till investeringen? Gör en låneförfrågan här. Det är bara en övning: inget skickas och inga pengar flyttas.",
    loading: {
      valuation: "Laddar värderingsmatris",
      loan: "Laddar lånverkstad",
      spotlight: "Laddar lån i fokus",
      studio: "Laddar kapitalstudio",
    },
    hints: {
      EAR: "Effektiv årsränta: årsräntan efter ränta-på-ränta.",
      APR: "Nominell årsränta före ränta-på-ränta.",
      Rf: "Riskfri ränta: det du kan få utan risk, till exempel på en statsobligation. Exempelvärde.",
    },
    footer: "© 2026 FlowForge. Ingen riktig betalning genomförs.",
    footerNav: "Sidfot",
    backToCapital: "Till kapitalvyn",
    help: "Hjälp",
  },
};

const SCENARIO_KEYS = [
  "corporate-ma",
  "personal-annuity",
  "continuous-compounding",
];
const WORKSPACE_KEYS = ["valuation", "loan", "spotlight", "studio"];

const PAGE_TITLES = {
  "/": "FlowForge – Financial planning dashboard",
  "/login": "Log in – FlowForge",
  "/register": "Create account – FlowForge",
  "/forgot-password": "Forgot password – FlowForge",
  "/reset-password": "Reset password – FlowForge",
};

function makeId() {
  return crypto.randomUUID();
}

function highlightTarget(id) {
  const target = document.getElementById(id);
  if (!target) return;

  target.focus?.({ preventScroll: true });
  target.classList.add("is-highlighted");
  window.setTimeout(function removeHighlight() {
    target.classList.remove("is-highlighted");
  }, 1600);
}

function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isMobile = useIsMobile();
  const goldRates = useGoldRates();

  const [signedIn, setSignedIn] = useState(readSignedIn);
  const [user, setUser] = useState(readUser);

  const [language, setLanguage] = useState("en");
  const [currency, setCurrency] = useState("SEK");
  const [showGrid, setShowGrid] = useState(false);
  const [viewDensity, setViewDensity] = useState("comfortable");
  const [commandOpen, setCommandOpen] = useState(false);
  const [newScenarioOpen, setNewScenarioOpen] = useState(false);
  const [activeScenarioKey, setActiveScenarioKey] = useState("corporate-ma");
  const [activeWorkspace, setActiveWorkspace] = useState("loan");
  // The loan amount shown in the gold strip while Loan spotlight is open.
  const [spotlightPrincipal, setSpotlightPrincipal] = useState(
    DEFAULT_LOAN.principal,
  );
  const [activeStudioSection, setActiveStudioSection] = useState("overview");
  const [period, setPeriod] = useState({ start: null, end: null });

  const [locationOpen, setLocationOpen] = useState(false);
  const [locatedAt, setLocatedAt] = useState(null);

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

  useEffect(() => {
    if (PAGE_TITLES[pathname]) document.title = PAGE_TITLES[pathname];
  }, [pathname]);

  function handleCreateScenario(scenario) {
    setCurrency(scenario.currency);
    if (scenario.notes) setNotes(scenario.notes);
  }

  function promptForLocation() {
    setLocationOpen(true);
  }

  setFormatLocale(language, currency);

  const s = STRINGS[language] ?? STRINGS.en;
  const scenarioTabs = SCENARIO_KEYS.map((key) => ({
    key,
    name: s.scenarios[key],
  }));

  const annualRate = Number(params.discountRate) || 0;
  const isContinuous = params.compounding === "continuous";
  const periodsPerYear =
    Number.isFinite(params.frequency) && params.frequency > 0
      ? params.frequency
      : 1;
  const discounting = {
    compounding: params.compounding,
    frequency: params.frequency,
  };

  const heroEar = effectiveAnnualRate(annualRate, discounting);
  const heroNpvValue = calculateNpv(annualRate, cashflows, discounting);

  const isDashboardPage = pathname === "/";
  const isLoginPage = pathname === "/login";
  const isRegisterPage = pathname === "/register";
  const isForgotPasswordPage = pathname === "/forgot-password";
  const isResetPasswordPage = pathname === "/reset-password";

  function handleSaveScenario() {
    toast.success("Scenario saved", {
      description: "Your changes have been saved.",
    });
  }

  function handleExportJSON() {
    exportJSON("flowforge-scenario.json", {
      params,
      cashflows,
      notes,
      loan: selectedLoan ?? DEFAULT_LOAN,
    });
  }

  function handleExportExcel() {
    exportCSV(
      datedFilename("flowforge-cashflows", "csv"),
      buildCashflowRows(cashflows, params.discountRate, language),
      language,
    );
    toast.success(language === "sv" ? "CSV exporterad" : "CSV exported");
  }

  function handleEditCashflow(index) {
    setEditDraft({
      t: String(cashflows[index].t),
      amount: amountToInput(cashflows[index].amount, language),
    });
    setEditingIndex(index);
  }

  function handleSaveCashflow(event) {
    event.preventDefault();
    const t = Number(editDraft.t);
    const amount = parseAmount(editDraft.amount, language);
    if (!Number.isFinite(t) || t < 0 || !Number.isFinite(amount)) return;

    setCashflows((rows) =>
      rows
        .map((row, i) => (i === editingIndex ? { ...row, t, amount } : row))
        .sort((a, b) => a.t - b.t),
    );
    setEditingIndex(null);
    toast.success("Cash flow updated");
  }

  function handleAddCashflow() {
    const t = nextFreeYear(cashflows);

    const sorted = [...cashflows, { id: makeId(), t, amount: 0 }].sort(
      (a, b) => a.t - b.t,
    );
    setCashflows(sorted);
    setEditDraft({ t: String(t), amount: "0" });
    setEditingIndex(sorted.findIndex((row) => row.t === t));
  }

  function handleDuplicateCashflow(index) {
    setCashflows((rows) => {
      const source = rows[index];
      if (!source) return rows;

      const t = nextFreeYear(rows, source.t + 1);

      return [...rows, { ...source, id: makeId(), t }].sort(
        (a, b) => a.t - b.t,
      );
    });

    toast.success("Cash flow duplicated");
  }

  function handleDeleteCashflow(index) {
    setCashflows((rows) => rows.filter((_, i) => i !== index));
    toast.success("Cash flow deleted");
  }

  const initialInvestmentAmount = Math.abs(
    Number(cashflows.find((flow) => Number(flow.t) === 0)?.amount) || 0,
  );

  function navigateFromCommand(workspace, targetId) {
    setActiveWorkspace(workspace);
    setCommandOpen(false);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        highlightTarget(targetId);
      });
    });
  }

  function openCommands() {
    setCommandOpen(true);
  }

  function openNewScenario() {
    setNewScenarioOpen(true);
  }

  function openCapitalPlanning() {
    setActiveWorkspace("studio");
    setActiveStudioSection("overview");
  }

  function adjustCapitalFromCommand() {
    setActiveStudioSection("overview");
    navigateFromCommand("studio", "capital-studio-sections");
  }

  function showDiscountRate() {
    navigateFromCommand("valuation", "discount-rate");
  }

  function handleLogout() {
    setUser(null);
    setSignedIn(false);
    navigate("/login", { replace: true });
  }

  function handleMockPayment(payment) {
    setMockPayments((payments) => [...payments, { ...payment, id: makeId() }]);
    // A period in the calendar filters the table and could hide the new row.
    setPeriod({ start: null, end: null });
  }

  function openMockPayment() {
    setActiveWorkspace("studio");

    // Wait for the menu to close and the tab to appear before moving there.
    setTimeout(() => {
      const field = document.getElementById("request-builder-amount");
      field?.scrollIntoView({ block: "center" });
      field?.focus({ preventScroll: true });
    }, 500);
  }

  useEffect(() => {
    if (activeWorkspace === "studio" && activeStudioSection === "overview") {
      document.getElementById("capital-studio-sections")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [activeWorkspace, activeStudioSection]);

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (isRegisterPage) {
    return (
      <Register
        language={language}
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
    return (
      <ResetPassword language={language} onResetPassword={resetPassword} />
    );
  }

  if (isForgotPasswordPage) {
    return (
      <ForgotPassword
        language={language}
        onBackToLogin={() => navigate("/login")}
      />
    );
  }

  if (!isDashboardPage && !isLoginPage) {
    return <PageNotFound language={language} />;
  }

  if (isLoginPage || !signedIn) {
    return (
      <LogIn
        language={language}
        onLogin={(nextUser) => {
          setUser(nextUser);
          setSignedIn(true);
          promptForLocation();
        }}
        onForgotPassword={() => navigate("/forgot-password")}
      />
    );
  }

  const cashflowTimeline = (
    <CashFlowTimeline
      cashflows={cashflows}
      setCashflows={setCashflows}
      rate={annualRate}
      compounding={params.compounding}
      frequency={params.frequency}
      language={language}
      maxT={Math.max(10, ...cashflows.map((flow) => Number(flow.t) || 0))}
    />
  );

  const cashflowSpreadsheet = (
    <SpreadsheetGrid
      cashflows={cashflows}
      showGrid={showGrid}
      viewDensity={viewDensity}
      language={language}
      setCashflows={setCashflows}
      params={params}
      marketRates={{
        apr: annualRate,
        compoundingPerYear: periodsPerYear,
      }}
    />
  );

  const rateMetrics = [
    ["EAR", "EAR", fmtPct(heroEar, 3)],
    ["APR", "APR", fmtPct(annualRate, 3)],
    [
      "Rf",
      <>
        R<sub>f</sub>
      </>,
      fmtPct(RISK_FREE_RATE, 3),
    ],
  ];

  return (
    <SidebarProvider mobile={isMobile} defaultOpen={!isMobile}>
      <ScrollToTop />
      <Toaster theme="dark" />
      <SidebarBreakpointSync mobile={isMobile} />

      <SidebarShell mobile={isMobile} language={language}>
        <AppMenubar
          language={language}
          showGrid={showGrid}
          onShowGridChange={setShowGrid}
          viewDensity={viewDensity}
          onViewDensityChange={setViewDensity}
          commandOpen={commandOpen}
          onOpenCommands={openCommands}
          onNewScenario={openNewScenario}
          onSaveScenario={handleSaveScenario}
          onAddPayment={openMockPayment}
          onExportCsv={handleExportExcel}
          onExportJson={handleExportJSON}
        />

        <AppSidebar
          language={language}
          onLanguageChange={setLanguage}
          currency={currency}
          onCurrencyChange={setCurrency}
          showGrid={showGrid}
          onShowGridChange={setShowGrid}
          viewDensity={viewDensity}
          onViewDensityChange={setViewDensity}
          period={period}
          onPeriodChange={setPeriod}
          locatedAt={locatedAt}
          onSaveSettings={handleSaveScenario}
          onOpenCapitalPlanning={openCapitalPlanning}
          onOpenWorkspace={setActiveWorkspace}
          notes={notes}
          onNotesChange={setNotes}
          onLogout={handleLogout}
        />
      </SidebarShell>

      <SidebarInset className="app-inset">
        <SidebarEdgeTrigger mobile={isMobile} language={language} />
        <UtilityRail
          branding={<AppBranding language={language} user={user} />}
          menu={<DashboardMenu loan={DEFAULT_LOAN} />}
          scenarios={scenarioTabs}
          activeKey={activeScenarioKey}
          onSelect={setActiveScenarioKey}
          language={language}
          visibleCount={1}
          ticker={[
            {
              label: s.discountRate,
              value: params.discountRate,
              hint: s.discountRateHint,
              onSelect: showDiscountRate,
            },
          ]}
          onExportJSON={handleExportJSON}
          onExportExcel={handleExportExcel}
        />

        {/* The hero holds the page's only h1, so it comes before every h2. */}
        <HeroHeader
          scenario={HERO_SCENARIO[language] ?? HERO_SCENARIO.en}
          npvValue={heroNpvValue}
          ear={heroEar}
          compounding={isContinuous ? Infinity : periodsPerYear}
          language={language}
          onCta={() => navigateFromCommand("valuation", "capital")}
        />

        <section
          id="npv-alerts"
          aria-labelledby="npv-alerts-title"
          className="npv-alerts glass shadow-soft"
        >
          <h2 id="npv-alerts-title" className="section-title">
            {s.ratesHeading}
          </h2>
          <div className="npv-alerts__row">
            <ToggleGroup
              variant="outline"
              aria-label={s.compoundingMode}
              className="npv-alerts__mode"
              value={params.compounding}
              onValueChange={(mode) =>
                mode &&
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
                {s.discrete}
              </ToggleGroupItem>
              <ToggleGroupItem
                value="continuous"
                className="utility-rail__scenario"
              >
                {s.continuous}
              </ToggleGroupItem>
            </ToggleGroup>

            <div className="npv-alerts__rates">
              {rateMetrics.map(([key, label, value]) => (
                <Tooltip key={key}>
                  <TooltipTrigger asChild>
                    <span tabIndex={0} className="rate-metric">
                      <span
                        className={
                          key === "Rf"
                            ? "rate-metric-label rate-metric-label--mixed"
                            : "rate-metric-label"
                        }
                      >
                        {label}
                      </span>{" "}
                      <strong className="rate-metric-value">{value}</strong>
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>{s.hints[key]}</TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>
        </section>

        <section id="capital" aria-labelledby="capital-title">
          <h2 id="capital-title" className="section-title">
            {s.workspacesHeading}
          </h2>
          {/* Same place on every tab, so the headings stay at the same height. */}
          <GoldCurrencyStrip
            gold={goldRates}
            amount={
              activeWorkspace === "spotlight"
                ? spotlightPrincipal
                : DEFAULT_LOAN.principal
            }
            currencyCode={currency}
          />
          <Tabs
            value={activeWorkspace}
            onValueChange={setActiveWorkspace}
            className="workspace-tabs"
          >
            <div className="workspace-panel glass shadow-soft">
              <TabsList
                aria-label={s.workspacesNav}
                className="workspace-tabs__list"
              >
                {WORKSPACE_KEYS.map((value) => (
                  <TabsTrigger
                    key={value}
                    value={value}
                    className="utility-rail__scenario"
                  >
                    {s.workspaces[value]}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent
                value="valuation"
                className="workspace-tabs__content"
              >
                <div className="workspace-tabs__stack">
                  <h3 className="panel-title">{s.workspaces.valuation}</h3>
                  <div className="valuation-console">
                    <ParameterConsole
                      params={params}
                      setParams={setParams}
                      language={language}
                    />
                  </div>
                  <NpvAlertStrip language={language} />
                  {cashflowTimeline}
                  {cashflowSpreadsheet}
                  <Suspense
                    fallback={<SectionFallback label={s.loading.valuation} />}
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

              <TabsContent value="loan" className="workspace-tabs__content">
                <h3 className="panel-title">{s.workspaces.loan}</h3>
                <Suspense fallback={<SectionFallback label={s.loading.loan} />}>
                  <LoanWorkbench
                    loan={selectedLoan}
                    language={language}
                    onLoanChange={setSelectedLoan}
                  />
                </Suspense>
              </TabsContent>

              <TabsContent
                value="spotlight"
                className="workspace-tabs__content"
              >
                <h3 className="panel-title">{s.workspaces.spotlight}</h3>
                <Suspense
                  fallback={<SectionFallback label={s.loading.spotlight} />}
                >
                  <LoanSpotlight
                    loan={selectedLoan ?? DEFAULT_LOAN}
                    params={params}
                    currency={currency}
                    language={language}
                    onPrincipalChange={setSpotlightPrincipal}
                  />
                </Suspense>
              </TabsContent>

              <TabsContent value="studio" className="workspace-tabs__content">
                <h3 className="panel-title">{s.workspaces.studio}</h3>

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
                  language={language}
                />

                <div className="workspace-tabs__block">
                  <Suspense
                    fallback={<SectionFallback label={s.loading.studio} />}
                  >
                    <CapitalStudio
                      rate={Number(params.discountRate) || 0}
                      amount={DEFAULT_LOAN.principal}
                      language={language}
                    />
                  </Suspense>
                </div>

                <article
                  className="ff-article"
                  aria-labelledby="payment-request-title"
                >
                  <Card className="loan-builder">
                    <header className="loan-builder__header">
                      <span className="loan-builder__pipe" aria-hidden="true" />
                      <h4
                        id="payment-request-title"
                        className="loan-builder__title"
                      >
                        {s.requestTitle}
                      </h4>
                    </header>

                    <div className="loan-builder__body">
                      <p className="loan-builder__intro">{s.requestIntro}</p>
                      <div className="loan-builder__builder">
                        <RequestBuilder
                          onSend={handleMockPayment}
                          language={language}
                          defaultCurrency={currency}
                        />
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
                </article>
              </TabsContent>
            </div>
          </Tabs>
        </section>

        <footer className="app-footer">
          <p className="app-footer__text">{s.footer}</p>
          <nav className="app-footer__nav" aria-label={s.footerNav}>
            <a className="app-footer__link" href="#capital">
              {s.backToCapital}
            </a>
            <a className="app-footer__link" href="#help">
              {s.help}
            </a>
          </nav>
        </footer>

        <CashflowEditDialog
          open={editingIndex !== null}
          draft={editDraft}
          onDraftChange={setEditDraft}
          onSave={handleSaveCashflow}
          onCancel={() => setEditingIndex(null)}
          language={language}
        />

        <NewScenarioDialog
          open={newScenarioOpen}
          onOpenChange={setNewScenarioOpen}
          onCreate={handleCreateScenario}
          language={language}
          currency={currency}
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

        <CommandPalette
          open={commandOpen}
          onOpenChange={setCommandOpen}
          language={language}
          onOpenDashboard={() => navigateFromCommand("valuation", "capital")}
          onAdjustCapital={adjustCapitalFromCommand}
          onViewLoanChart={() => navigateFromCommand("loan", "capital")}
        />
      </SidebarInset>
    </SidebarProvider>
  );
}

export default App;
