import { lazy, Suspense, useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";
import { Toaster } from "./components/ui/sonner.jsx";
import { useIsMobile } from "./components/hooks/use-mobile.jsx";
import { useGoldRates } from "./components/hooks/use-gold-rates.jsx";
import LocationDialog from "./components/location-dialog.jsx";

import {
  buildCashflowRows,
  datedFilename,
  exportCSV,
  exportJSON,
} from "./lib/excel-exports.js";
import { resetPassword } from "./lib/auth-api.js";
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
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./components/ui/resizable.jsx";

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
    subtitle: "Evaluate investment decisions",
    description: "Explore how timing and compounding affect capital.",
  },
  sv: {
    subtitle: "Utvärdera investeringsbeslut",
    description: "Utforska hur tidpunkt och ränta-på-ränta påverkar kapitalet.",
  },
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

// One meaningful document title per view (the app has a single index.html).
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

// Picks an element in the DOM and gives it a class for a moment, so the
// visitor can see where a shortcut or link took them. The look of the class
// is in index.css (.is-highlighted).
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

  useEffect(() => {
    // Unknown paths: PageNotFound sets its own (translated) title.
    if (PAGE_TITLES[pathname]) document.title = PAGE_TITLES[pathname];
  }, [pathname]);

  function handleCreateScenario(scenario) {
    setCurrency(scenario.currency);
    if (scenario.notes) setNotes(scenario.notes);
  }

  // Opens the location dialog every time the user signs in or registers.
  function promptForLocation() {
    setLocationOpen(true);
  }

  // Numbers are written in the chosen language and currency (fmtCurrency etc.).
  setFormatLocale(language, currency);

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
      amount: String(cashflows[index].amount),
    });
    setEditingIndex(index);
  }

  function handleSaveCashflow(event) {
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

  // The rate in the top bar: opens the Valuation Lab and the discount-rate slider.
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

  return (
    <SidebarProvider
      mobile={isMobile}
      defaultOpen={!window.matchMedia("(max-width: 767px)").matches}
    >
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
          scenarios={SCENARIO_TABS}
          activeKey={activeScenarioKey}
          onSelect={setActiveScenarioKey}
          language={language}
          ticker={[
            {
              label: language === "sv" ? "Diskonteringsränta" : "Discount rate",
              value: params.discountRate,
              hint:
                language === "sv"
                  ? "Ändra i parameterkonsolen"
                  : "Change in Parameter Console",
              onSelect: showDiscountRate,
            },
          ]}
          onExportJSON={handleExportJSON}
          onExportExcel={handleExportExcel}
        />

        <section
          id="npv-alerts"
          aria-label="NPV alerts and compounding settings"
          className="npv-alerts glass shadow-soft"
        >
          <div className="npv-alerts__row">
            <ToggleGroup
              variant="outline"
              aria-label="Compounding mode"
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
                Discrete
              </ToggleGroupItem>
              <ToggleGroupItem
                value="continuous"
                className="utility-rail__scenario"
              >
                Continuous
              </ToggleGroupItem>
            </ToggleGroup>

            <div className="npv-alerts__rates">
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
                    <span tabIndex={0} className="rate-metric">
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
          scenario={HERO_SCENARIO[language] ?? HERO_SCENARIO.en}
          npvValue={heroNpvValue}
          ear={heroEar}
          compounding={isContinuous ? Infinity : periodsPerYear}
          language={language}
        />

        <section id="capital" aria-label="Capital workspaces">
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
            className="workspace-tabs"
          >
            <div className="workspace-panel glass shadow-soft">
              <TabsList
                aria-label="Financial workspaces"
                className="workspace-tabs__list"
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

              <TabsContent
                value="valuation"
                className="workspace-tabs__content"
              >
                <div className="workspace-tabs__stack">
                  <div className="valuation-console">
                    <ParameterConsole
                      params={params}
                      setParams={setParams}
                      language={language}
                    />
                  </div>
                  <NpvAlertStrip language={language} />
                  {isMobile ? (
                    <>
                      {cashflowTimeline}
                      {cashflowSpreadsheet}
                    </>
                  ) : (
                    <ResizablePanelGroup
                      orientation="vertical"
                      className="cash-flow-split"
                    >
                      <ResizablePanel defaultSize="50%" minSize="25%">
                        <div className="cash-flow-split__pane">
                          {cashflowTimeline}
                        </div>
                      </ResizablePanel>
                      <ResizableHandle withHandle aria-label="Resize panels" />
                      <ResizablePanel defaultSize="50%" minSize="25%">
                        <div className="cash-flow-split__pane">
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

              <TabsContent value="loan" className="workspace-tabs__content">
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

              <TabsContent
                value="spotlight"
                className="workspace-tabs__content"
              >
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

              <TabsContent value="studio" className="workspace-tabs__content">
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

                <article
                  className="ff-article"
                  aria-labelledby="payment-request-title"
                >
                  <Card className="loan-builder">
                    <header className="loan-builder__header">
                      <span className="loan-builder__pipe" aria-hidden="true" />
                      <h3
                        id="payment-request-title"
                        className="loan-builder__title"
                      >
                        Request funding
                      </h3>
                      <span className="loan-builder__subtitle">
                        Capital Studio
                      </span>
                    </header>

                    <div className="loan-builder__body">
                      <p className="loan-builder__intro">
                        Turn the capital needs in this plan into a payment
                        request. Submitting simulates sending a request; no
                        payment is processed.
                      </p>
                      <div className="loan-builder__builder">
                        <RequestBuilder
                          onSend={handleMockPayment}
                          language={language}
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
          <p className="app-footer__text">
            {language === "sv"
              ? "© 2026 FlowForge. Ingen riktig betalning genomförs."
              : "© 2026 FlowForge. No real payments are processed."}
          </p>
          <nav className="app-footer__nav" aria-label="Footer">
            <a className="app-footer__link" href="#capital">
              {language === "sv" ? "Till kapitalvyn" : "Back to capital"}
            </a>
            <a className="app-footer__link" href="#help">
              {language === "sv" ? "Hjälp" : "Help"}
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
