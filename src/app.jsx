import { lazy, Suspense, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { toast } from "sonner";
import { Toaster } from "./components/UI/sonner.jsx";
import { useIsMobile } from "./components/hooks/use-mobile.jsx";

import { mockUser } from "./mockUser.js";
import { exportCSV, exportJSON } from "./lib/excelExports.js";
import { resetPassword } from "./lib/authApi.js";

import { AspectRatio } from "./components/UI/AspectRatio.jsx";
import { Button } from "./components/UI/button.jsx";
import { Input } from "./components/UI/input.jsx";
import { Progress } from "./components/UI/progress.jsx";
import { RadioGroup, RadioGroupItem } from "./components/UI/radiogroup.jsx";
import { Image } from "./components/UI/Image.jsx";
import { Separator } from "./components/UI/seperator.jsx";
import { Slider } from "./components/UI/slider.jsx";
import { Switch } from "./components/UI/switch.jsx";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./components/UI/tooltip.jsx";
import { ToggleGroup, ToggleGroupItem } from "./components/UI/togglegroup.jsx";
import { Textarea } from "./components/UI/textarea.jsx";
import { LOAN_SCENARIOS } from "./lib/mockData.js";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Menu,
  MenuDivider,
  MenuGroup,
  MenuItem,
} from "./components/UI/Menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./components/UI/alertbox.jsx";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./components/UI/breadcrumbs.jsx";
import { Card, CardContent } from "./components/UI/card.jsx";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "./components/UI/context-menue.jsx";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "./components/UI/chart.jsx";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "./components/UI/command.jsx";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./components/UI/dialog.jsx";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./components/UI/form.jsx";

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
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./components/UI/sheet.jsx";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./components/UI/table.jsx";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./components/UI/tabs.jsx";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "./components/UI/sb_menubar--top.jsx";

import NpvAlertStrip from "./components/NpvAlertStrip.jsx";
import ParameterConsole from "./components/ParameterConsole.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import SpreadsheetGrid from "./components/SpreadsheetGrid.jsx";
import UtilityRail from "./components/UtilityRail.jsx";
import { Skeleton } from "./components/UI/skeleton.jsx";
import Register from "./pages/Register.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import LogIn from "./pages/LogIn.jsx";
import OAuthConsent from "./pages/OAuthConsent.jsx";
import CashFlowTimeline from "./components/CashFlowTimeline.jsx";
import DataTable from "./components/datatable.jsx";
import EmptyState from "./components/emptystate.jsx";
import GoldCurrencyStrip from "./components/GoldCurrencyStrip.jsx";
import HeroHeader from "./components/HeroHeader.jsx";
import LanguageSwitcher from "./components/languageswitcher.jsx";
import LoanAmortizationChart from "./components/LoanAmortizationChart.jsx";
import RequestBuilder from "./components/requestbuilder.jsx";
import TableDemo from "./components/tabledemo.jsx";
import TypographyDemo from "./components/typographydemo.jsx";
import SidebarSection from "./components/SidebarSection.jsx";
import SidebarCalendar from "./components/SidebarCalender.jsx";

import Logotype from "./assets/FlowForge-1.svg";
import ProfileMini from "./assets/Logotype-6.svg";
import InvestmentImage from "./assets/Logotype-3.svg";
import FlowForgeWordmark from "./assets/FlowForgeWordmark.svg";
import TechnologyGreenLinesBackground from "./assets/technology-green-lines-background.jpg";
import PageNotFound from "./lib/PageNotFound.jsx";

const ValuationMatrix = lazy(() => import("./components/ValuationMatrix.jsx"));
const LoanWorkbench = lazy(() => import("./components/LoanWorkbench.jsx"));
const CapitalStudio = lazy(() => import("./components/CapitalStudio.jsx"));

const NOTES_KEY = "flowforge-scenario-notes";
const NOTES_MAX = 500;

function SectionFallback({ label, height = "16rem" }) {
  return (
    <div role="status" aria-busy="true" className="section-fallback">
      <span className="sr-only">{label}</span>
      <Skeleton className="section-fallback__title" />
      <Skeleton className="section-fallback__block" style={{ height }} />
    </div>
  );
}

function SidebarBreakpointSync({ mobile }) {
  const { setOpen } = useSidebar();

  // Collapse on phones and expand on desktop when the window crosses 768px
  useEffect(() => {
    setOpen(!mobile);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobile]);

  return null;
}

function SidebarShell({ mobile, children }) {
  const { open, setOpen } = useSidebar();

  if (!mobile) {
    return <Sidebar collapsible="icon">{children}</Sidebar>;
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="left" className="sidebar-sheet">
        <SheetHeader className="sr-only">
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription>Workspace settings and menus.</SheetDescription>
        </SheetHeader>
        {children}
      </SheetContent>
    </Sheet>
  );
}

function SidebarEdgeTrigger({ mobile }) {
  const { open } = useSidebar();
  const left = mobile
    ? "0px"
    : open
      ? "calc(16rem - 1px)"
      : "calc(3.5rem - 1px)";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <SidebarTrigger
          className={`group fixed top-1/2 z-50 -translate-y-1/2 overflow-visible rounded-l-none rounded-r-full border border-l-0 border-[#ff6610]/80 bg-black/90 p-0 shadow-[0_0_12px_rgba(255,102,16,0.35)] hover:bg-[#ff6610]/15 ${mobile ? "h-12 w-8" : "h-8 w-4"}`}
          style={{ left }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 18 24"
            className="h-6 w-4"
            fill="none"
          >
            <path
              d="M6 3 A9 9 0 0 1 6 21"
              fill="rgb(255 102 16 / 15%)"
              stroke="#ff6610"
              strokeWidth="2"
            />
            <path
              d={open ? "M12 9 9 12l3 3" : "M9 9l3 3-3 3"}
              stroke="#ff6610"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </SidebarTrigger>
      </TooltipTrigger>
      <TooltipContent side="right">
        {open ? "Close sidebar" : "Open sidebar"}
      </TooltipContent>
    </Tooltip>
  );
}

function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [openAccordion, setOpenAccordion] = useState("");
  const [signedIn, setSignedIn] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [accent, setAccent] = useState(70);
  const [titleSize, setTitleSize] = useState(32);
  const [presenceStatus] = useState("online");
  const [selectedDate] = useState();
  const [commandOpen, setCommandOpen] = useState(false);
  const [contextOptionEnabled, setContextOptionEnabled] = useState(false);
  const [presenceHovered, setPresenceHovered] = useState(false);
  const [calendarHovered, setCalendarHovered] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpMessage, setOtpMessage] = useState("");
  const [showGrid, setShowGrid] = useState(false);
  const [viewDensity, setViewDensity] = useState("comfortable");
  const [compoundingFrequency, setCompoundingFrequency] = useState("annual");
  const [sliderValue, setSliderValue] = useState([50]);
  const [activeScenarioKey, setActiveScenarioKey] = useState("corporate-ma");
  const [showNpvAlerts, setShowNpvAlerts] = useState(true);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editDraft, setEditDraft] = useState({ t: "", amount: "" });
  const [deleteIndex, setDeleteIndex] = useState(null);
  const makeId = () => crypto.randomUUID();
  const [mockPayments, setMockPayments] = useState([]);
  const isMobile = useIsMobile();

  const [activeWorkspace, setActiveWorkspace] = useState("loan");
  const [language, setLanguage] = useState("en");
  const [currency, setCurrency] = useState("SEK");
  const [period, setPeriod] = useState({ start: null, end: null });
  const [activeStudioSection, setActiveStudioSection] = useState("overview");
  const [params, setParams] = useState({
    discountRate: 0.05,
    taxRate: 0.25,
    inflation: 0.02,
    riskPremium: 0.03,
    frequency: 12,
    compounding: "discrete",
  });
  const [selectedLoan, setSelectedLoan] = useState(
    () => LOAN_SCENARIOS[0] ?? null,
  );

  const [newScenarioOpen, setNewScenarioOpen] = useState(false);
  const [notes, setNotes] = useState(() => {
    try {
      return localStorage.getItem(NOTES_KEY) ?? "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_KEY, notes);
    } catch {
      // Storage unavailable (private mode or quota); notes stay in memory.
    }
  }, [notes]);

  const scenarioForm = useForm({
    defaultValues: {
      name: "",
      currency: "SEK",
      periodFrom: "",
      periodTo: "",
      notes: "",
    },
  });

  const handleCreateScenario = (values) => {
    const scenario = {
      ...values,
      name: String(values.name ?? "").trim(),
      notes: String(values.notes ?? "").trim(),
    };

    console.log("Scenario created", scenario);
    setCurrency(scenario.currency);
    if (scenario.notes) setNotes(scenario.notes);
    setNewScenarioOpen(false);
    scenarioForm.reset();
  };

  const scenarioValues = scenarioForm.watch();
  const completenessFields = ["name", "periodFrom", "periodTo"];
  const filledCount = completenessFields.filter(
    (key) => String(scenarioValues[key] ?? "").trim() !== "",
  ).length;
  const completeness = Math.round(
    (filledCount / completenessFields.length) * 100,
  );

  const [cashflows, setCashflows] = useState([
    { id: makeId(), t: 0, amount: -10000 },
    { id: makeId(), t: 5, amount: 2500 },
    { id: makeId(), t: 10, amount: 15000 },
  ]);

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

  const scenarioTabs = [
    { key: "corporate-ma", name: "Corporate M&A" },
    { key: "personal-annuity", name: "Personal Annuity" },
    { key: "continuous-compounding", name: "Continuous compounding" },
  ];

  const isDashboardPage = pathname === "/";
  const isLoginPage = pathname === "/login";
  const isRegisterPage = pathname === "/register";
  const isForgotPasswordPage = pathname === "/forgot-password";
  const isResetPasswordPage = pathname === "/reset-password";
  const isOAuthConsent =
    pathname === "/oauth-consent" || pathname === "/oauth/consent";

  const aprRf = Number(params.discountRate) || 0;
  const frequency = Number(params.frequency);
  const ear =
    params.compounding === "continuous"
      ? Math.expm1(aprRf)
      : Number.isFinite(frequency) && frequency > 0
        ? (1 + aprRf / frequency) ** frequency - 1
        : aprRf;

  const handleSaveScenario = () => {
    toast.success("Scenario saved", {
      description: "Your changes have been saved.",
    });
  };

  const verifyOtp = () => {
    setOtpMessage(
      otp === "123456" ? "Code verified." : "Invalid verification code.",
    );
  };

  const handleExportJSON = () => {
    exportJSON("flowforge-scenario.json", {
      params,
      cashflows,
      notes,
      loan: selectedLoan ?? loan,
    });
  };

  const handleExportExcel = () => {
    exportCSV("flowforge-cashflows.csv", [
      ["Year", "Label", "Cash Flow"],
      ...cashflows.map((cashflow) => [
        cashflow.t,
        cashflow.label ?? "",
        cashflow.amount,
      ]),
    ]);
  };

  const presence = {
    online: { label: "Online", color: "#00ff66" },
    inactive: { label: "Inactive", color: "#ffcc00" },
    offline: { label: "Offline", color: "#ff3333" },
  }[presenceStatus] ?? { label: "Offline", color: "#ff3333" };

  const loan = {
    principal: 250000,
    annualRate: 0.055,
    years: 20,
    frequency: 12,
  };

  const activeLoan = selectedLoan ?? loan;

  const chartData = Array.from({ length: activeLoan.years + 1 }, (_, year) => {
    const r = activeLoan.annualRate / activeLoan.frequency;
    const n = activeLoan.years * activeLoan.frequency;
    const k = year * activeLoan.frequency;
    const balance =
      r === 0
        ? activeLoan.principal * (1 - k / n)
        : (activeLoan.principal * ((1 + r) ** n - (1 + r) ** k)) /
          ((1 + r) ** n - 1);

    return { year, balance: Math.max(0, Math.round(balance)) };
  });

  const gold = {
    spotUSD: 2650.75,
    asOf: new Date().toISOString(),
    currencies: [
      { code: "SEK", flag: "🇸🇪", perOz: 28500 },
      { code: "USD", flag: "🇺🇸", perOz: 2650.75 },
      { code: "EUR", flag: "🇪🇺", perOz: 2450.2 },
    ],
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
  const allocatedInvestmentAmount =
    (initialInvestmentAmount * (sliderValue[0] || 0)) / 100;
  const remainingInvestmentAmount =
    initialInvestmentAmount - allocatedInvestmentAmount;
  const formatInvestmentAmount = (amount) =>
    new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);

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
    document.documentElement.style.setProperty(
      "--bg-color",
      theme === "dark" ? "#000" : "#f5f5f5",
    );
    document.documentElement.style.setProperty(
      "--text-color",
      theme === "dark" ? "#00ff66" : "#003300",
    );
  }, [theme]);

  useEffect(() => {
    if (activeWorkspace === "studio" && activeStudioSection === "overview") {
      document.getElementById("capital-studio-sections")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [activeWorkspace, activeStudioSection]);

  useEffect(() => {
    const green = Math.min(255, 100 + Number(accent));
    document.documentElement.style.setProperty(
      "--accent-color",
      `rgb(0, ${green}, 102)`,
    );
  }, [accent]);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--title-size",
      `${titleSize}px`,
    );
  }, [titleSize]);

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
        onRegister={() => {
          setSignedIn(true);
          navigate("/", { replace: true });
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
    return <PageNotFound />;
  }

  const branding = (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        flex: "0 1 auto",
        minWidth: 0,
        gap: "0.5rem",
        marginLeft: 0,
      }}
    >
      <Image
        id="profile-mini"
        src={ProfileMini}
        alt=""
        style={{
          display: "block",
          width: "15px",
          height: "15px",
          padding: "2px",
          boxSizing: "content-box",
          objectFit: "cover",
          borderRadius: "30%",
          outline: "1px solid #fff",
          outlineOffset: "2px",
        }}
      />

      <span
        style={{
          color: "#fff",
          fontSize: "0.75rem",
          fontFamily: "'Fredoka', sans-serif",
          minWidth: 0,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        Welcome, {mockUser.name}
      </span>

      <span
        onMouseEnter={() => setPresenceHovered(true)}
        onMouseLeave={() => setPresenceHovered(false)}
        onFocus={() => setPresenceHovered(true)}
        onBlur={() => setPresenceHovered(false)}
        tabIndex={0}
        style={{
          position: "relative",
          display: "inline-flex",
          flex: "0 0 auto",
          cursor: "default",
        }}
      >
        <span
          aria-label={presence.label}
          role="img"
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: presence.color,
          }}
        />

        {presenceHovered && (
          <span
            role="tooltip"
            style={{
              position: "absolute",
              top: "14px",
              left: "50%",
              transform: "translateX(-50%)",
              padding: "4px 8px",
              borderRadius: "4px",
              backgroundColor: "#222",
              color: "#00ff66",
              fontSize: "9px",
              whiteSpace: "nowrap",
              zIndex: 10,
            }}
          >
            {presence.label}
          </span>
        )}
      </span>
    </div>
  );

  const menu = (
    <Menu
      trigger={
        <button
          type="button"
          className="utility-action-button inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 text-xs font-bold text-white"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: "44px",
            minHeight: "44px",
            padding: "0 10px",
            color: "#fff",
            background: "transparent",
            border: "0.5px solid rgba(245, 245, 240, 0.6)",
            borderRadius: "4px",
            fontSize: "0.75rem",
            fontWeight: "bold",
            whiteSpace: "nowrap",
            cursor: "pointer",
          }}
        >
          Menu
        </button>
      }
    >
      <MenuGroup title="Dashboard">
        <MenuItem id="duplicate" title="Overview of all saved financial models">
          Scenario Dashboard
        </MenuItem>
        <MenuItem id="edit" title="Analyze loan payoffs & comfort thresholds">
          Loan Calculations
        </MenuItem>
        <MenuItem id="delete" title="Model long-term savings & lost interest">
          Saving Projects
        </MenuItem>
      </MenuGroup>

      <MenuDivider />

      <MenuGroup
        title="Portfolio"
        tooltip="Summary of active financial scenarios"
      >
        <MenuItem id="customer" title="Live exchange rate & gold pricing">
          Monitor Market Rates
        </MenuItem>
        <MenuItem
          id="subscription"
          title="Overlay financial models side-by-side"
        >
          Scenario Comparison
        </MenuItem>
        <MenuItem id="account" title="View previous scenarios & changes">
          Scenario History
        </MenuItem>
      </MenuGroup>

      <MenuDivider />

      <Accordion
        type="single"
        collapsible
        value={openAccordion}
        onValueChange={setOpenAccordion}
      >
        <AccordionItem value="principal">
          <AccordionTrigger>Principal</AccordionTrigger>
          <AccordionContent>
            Initial loan amount: ${loan.principal.toLocaleString()}.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="interest">
          <AccordionTrigger>Interest</AccordionTrigger>
          <AccordionContent>
            Annual interest rate: {(loan.annualRate * 100).toFixed(2)}%.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="balance" style={{ borderBottom: 0 }}>
          <AccordionTrigger>Remaining balance</AccordionTrigger>
          <AccordionContent>
            View the amortization chart below to see how the balance changes
            over the loan term.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Menu>
  );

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
        onLogin={() => setSignedIn(true)}
        onForgotPassword={() => navigate("/forgot-password")}
      />
    );
  }

  return (
    <TooltipProvider delayDuration={300}>
    <SidebarProvider
      mobile={isMobile}
      defaultOpen={!window.matchMedia("(max-width: 767px)").matches}
    >
      <ScrollToTop />
      <Toaster theme={theme} />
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
              <SidebarSection title="Personal Settings">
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
                <SidebarCalendar range={period} onChange={setPeriod} />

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
                <BreadcrumbLink href="/">Login</BreadcrumbLink>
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
          branding={branding}
          menu={menu}
          scenarios={scenarioTabs}
          activeKey={activeScenarioKey}
          onSelect={setActiveScenarioKey}
          compounding={params.compounding}
          setCompounding={(mode) =>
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
              <ToggleGroupItem value="discrete" className="utility-rail__scenario">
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
                ["EAR", "9.690%", "Effective annual rate: the yearly rate after compounding."],
                ["APR", "9.240%", "Annual percentage rate: the nominal yearly rate before compounding."],
                ["Rf", "3.800%", "Risk-free rate: the return on a risk-free investment."],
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
          scenario={{
            subtitle: "Evaluate investment decisions",
            description: "Explore how timing and compounding affect capital.",
          }}
          npvValue={heroNpvValue}
          ear={heroEar}
          compounding={isContinuous ? Infinity : periodsPerYear}
        />

        <div id="capital">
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
                {[
                  { value: "valuation", label: "Valuation Lab" },
                  { value: "loan", label: "Loan Workbench" },
                  { value: "studio", label: "Capital Studio" },
                ].map(({ value, label }) => (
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
                <GoldCurrencyStrip
                  gold={gold}
                  amount={10000}
                  currencyCode="SEK"
                />

                <div className="mt-4 space-y-4">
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
                    fallback={<SectionFallback label="Loading valuation matrix" />}
                  >
                    <ValuationMatrix
                      cashflows={cashflows}
                      params={params}
                      annuity={{ n: 20, pmt: 5000, growth: 0.02 }}
                    />
                  </Suspense>
                  <section className="my-6 w-full min-w-0 cf-schedule">
                    <header className="cf-schedule__header">
                      <span className="cf-schedule__pipe" aria-hidden="true" />
                      <div>
                        <h2 className="cf-heading">Cash-flow schedule</h2>
                        <p className="cf-schedule__description">
                          Projected cash flows by year. Right-click a row for
                          actions.
                        </p>
                      </div>
                    </header>

                    <div className="cf-schedule__table-wrap">
                      <Table className="cf-table">
                        <TableHeader>
                          <TableRow>
                            <TableHead>Year</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead className="table__right">
                              Amount
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {cashflows.map((cashflow, index) => (
                            <ContextMenu key={cashflow.id}>
                              <ContextMenuTrigger asChild>
                                <TableRow className="cf-row" tabIndex={0}>
                                  <TableCell>{cashflow.t}</TableCell>
                                  <TableCell>
                                    {cashflow.t === 0
                                      ? "Initial investment"
                                      : "Projected"}
                                  </TableCell>
                                  <TableCell
                                    className={`table__right ${
                                      cashflow.amount < 0
                                        ? "cf-amount--out"
                                        : "cf-amount--in"
                                    }`}
                                  >
                                    {cashflow.amount.toLocaleString("en-US", {
                                      style: "currency",
                                      currency: "USD",
                                    })}
                                  </TableCell>
                                </TableRow>
                              </ContextMenuTrigger>

                              <ContextMenuContent>
                                <ContextMenuLabel>
                                  Year {cashflow.t}
                                </ContextMenuLabel>
                                <ContextMenuSeparator />
                                <ContextMenuItem
                                  onSelect={() =>
                                    setTimeout(
                                      () => handleEditCashflow(index),
                                      0,
                                    )
                                  }
                                >
                                  Edit
                                </ContextMenuItem>
                                <ContextMenuItem
                                  onSelect={() =>
                                    handleDuplicateCashflow(index)
                                  }
                                >
                                  Duplicate
                                </ContextMenuItem>
                                <ContextMenuItem
                                  disabled={cashflows.length <= 1}
                                  onSelect={() =>
                                    setTimeout(() => setDeleteIndex(index), 0)
                                  }
                                >
                                  Delete
                                </ContextMenuItem>
                              </ContextMenuContent>
                            </ContextMenu>
                          ))}
                        </TableBody>
                        <TableFooter>
                          <TableRow>
                            <TableCell colSpan={2}>Net cash flow</TableCell>
                            <TableCell
                              className={`table__right ${
                                cashflows.reduce((sum, c) => sum + c.amount, 0) <
                                0
                                  ? "cf-amount--out"
                                  : "cf-amount--in"
                              }`}
                            >
                              {cashflows
                                .reduce((sum, c) => sum + c.amount, 0)
                                .toLocaleString("en-US", {
                                  style: "currency",
                                  currency: "USD",
                                })}
                            </TableCell>
                          </TableRow>
                        </TableFooter>
                        <TableCaption>
                          Net cash flow is the undiscounted sum of all years.
                        </TableCaption>
                      </Table>
                    </div>

                    <AlertDialog
                      open={deleteIndex !== null}
                      onOpenChange={(open) => !open && setDeleteIndex(null)}
                    >
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Delete year {cashflows[deleteIndex]?.t}?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            This removes the cash flow and updates the NPV,
                            timeline, and spreadsheet.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => {
                              handleDeleteCashflow(deleteIndex);
                              setDeleteIndex(null);
                            }}
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </section>
                </div>
              </TabsContent>

              <TabsContent value="loan" className="mt-4">
                <GoldCurrencyStrip
                  gold={gold}
                  amount={10000}
                  currencyCode="SEK"
                />

                <div className="mt-4">
                  <Suspense
                    fallback={<SectionFallback label="Loading loan workbench" />}
                  >
                    <LoanWorkbench
                      loan={selectedLoan}
                      onLoanChange={setSelectedLoan}
                    />
                  </Suspense>
                </div>

                <Card
                  id="loan-chart"
                  aria-label="Loan balance over time"
                  className="lb mt-4"
                >
                  <header className="lb__header">
                    <span className="lb__pipe" aria-hidden="true" />
                    <h3 className="lb__title">Loan balance</h3>
                    <span className="lb__subtitle">
                      {activeLoan.years} years ·{" "}
                      {(activeLoan.annualRate * 100).toFixed(2)}%
                    </span>
                  </header>

                  <div className="lb__body">
                    <AspectRatio ratio={16 / 9} className="w-full">
                      <ChartContainer
                        config={{
                          balance: { label: "Balance", color: "#66ff10" },
                        }}
                        className="h-full w-full"
                      >
                        <AreaChart data={chartData} accessibilityLayer>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            vertical={false}
                          />
                          <XAxis
                            dataKey="year"
                            tickFormatter={(year) => `${year}y`}
                            tickLine={false}
                            axisLine={false}
                          />
                          <YAxis
                            tickFormatter={(value) =>
                              formatInvestmentAmount(value)
                            }
                            tickLine={false}
                            axisLine={false}
                            width={72}
                          />
                          <ChartTooltip
                            content={
                              <ChartTooltipContent
                                formatter={(value) => (
                                  <>
                                    <span>Balance</span>
                                    <strong>
                                      {formatInvestmentAmount(value)}
                                    </strong>
                                  </>
                                )}
                              />
                            }
                          />
                          <Area
                            dataKey="balance"
                            type="monotone"
                            stroke="var(--color-balance)"
                            strokeWidth={2}
                            fill="var(--color-balance)"
                            fillOpacity={0.18}
                          />
                        </AreaChart>
                      </ChartContainer>
                    </AspectRatio>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="studio" className="mt-4">
                <GoldCurrencyStrip
                  gold={gold}
                  amount={10000}
                  currencyCode="SEK"
                />

                <Tabs
                  id="capital-studio-sections"
                  value={activeStudioSection}
                  onValueChange={setActiveStudioSection}
                  className="my-4 w-full min-w-0"
                  style={{ scrollMarginTop: "1rem" }}
                >
                  <div className="w-full min-w-0 rounded-xl border border-border glass p-3 shadow-soft">
                    <TabsList aria-label="Scenario sections">
                      {[
                        { value: "overview", label: "Overview" },
                        { value: "cash-flow", label: "Cash flow" },
                        { value: "loan", label: "Loan" },
                      ].map(({ value, label }) => (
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
                      value="overview"
                      className="mt-4 text-xs text-muted-foreground"
                    >
                      Review your scenario assumptions and investment
                      allocation.
                    </TabsContent>
                    <TabsContent
                      value="cash-flow"
                      className="mt-4 text-xs text-muted-foreground"
                    >
                      {cashflows.length} cash-flow entries in this scenario.
                    </TabsContent>
                    <TabsContent
                      value="loan"
                      className="mt-4 text-xs text-muted-foreground"
                    >
                      Loan principal: ${loan.principal.toLocaleString()} at{" "}
                      {(loan.annualRate * 100).toFixed(2)}% annual interest.
                    </TabsContent>
                  </div>
                </Tabs>

                <section
                  aria-label="Investment allocation"
                  className="my-5 w-full max-w-md space-y-3"
                >
                  <Card className="w-full rounded-xl border border-white/10 bg-black/40 p-4 shadow-lg">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <label
                        htmlFor="investment-slider"
                        className="text-sm font-medium text-white"
                        style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                      >
                        Investment allocation
                      </label>
                      <output
                        htmlFor="investment-slider"
                        className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-sm font-semibold text-emerald-300"
                        style={{ fontFamily: "'Fredoka', sans-serif" }}
                      >
                        {sliderValue[0]}%
                      </output>
                    </div>

                    <Slider
                      id="investment-slider"
                      aria-label="Investment allocation"
                      min={0}
                      max={100}
                      step={1}
                      value={sliderValue}
                      onValueChange={setSliderValue}
                      className="py-2"
                      trackClassName="h-2 bg-white/10"
                      rangeClassName="bg-gradient-to-r from-emerald-500 via-green-400 to-lime-300"
                      thumbClassName="h-5 w-5 border-2 border-emerald-300 bg-gradient-to-br from-white to-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.65)] focus-visible:ring-2 focus-visible:ring-emerald-300"
                    />

                    <div
                      className="mt-2 flex justify-between text-[10px] text-white/50"
                      style={{ fontFamily: "'Fredoka', sans-serif" }}
                    >
                      <span>0%</span>
                      <span>100%</span>
                    </div>
                  </Card>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Card className="rounded-lg border border-emerald-400/30 bg-emerald-400/10">
                      <CardContent className="p-3">
                        <p
                          className="text-[10px] font-medium uppercase tracking-wider text-white/60"
                          style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                        >
                          Allocated
                        </p>
                        <p
                          className="mt-1 text-lg font-semibold text-emerald-300"
                          style={{ fontFamily: "'Literaturnaya', serif" }}
                        >
                          {formatInvestmentAmount(allocatedInvestmentAmount)}
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="rounded-lg border border-white/10 bg-white/5">
                      <CardContent className="p-3">
                        <p
                          className="text-[10px] font-medium uppercase tracking-wider text-white/60"
                          style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
                        >
                          Remaining
                        </p>
                        <p
                          className="mt-1 text-lg font-semibold text-white"
                          style={{ fontFamily: "'Literaturnaya', serif" }}
                        >
                          {formatInvestmentAmount(remainingInvestmentAmount)}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </section>

                <div className="mt-4">
                  <Suspense
                    fallback={<SectionFallback label="Loading capital studio" />}
                  >
                    <CapitalStudio
                      rate={Number(params.discountRate) || 0}
                      amount={loan.principal}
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
                    <DataTable payments={mockPayments} />
                  </div>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        <Dialog
          open={newScenarioOpen}
          onOpenChange={(open) => {
            setNewScenarioOpen(open);
            if (!open) scenarioForm.reset();
          }}
        >
          <DialogContent size="sm">
            <Form {...scenarioForm}>
              <form
                onSubmit={scenarioForm.handleSubmit(handleCreateScenario)}
                className="new-scenario"
              >
                <DialogHeader>
                  <DialogTitle>New scenario</DialogTitle>
                  <DialogDescription>
                    Name your scenario and choose its currency and period.
                  </DialogDescription>
                </DialogHeader>

                <div className="new-scenario__completeness">
                  <div className="new-scenario__completeness-label">
                    <span>Completeness</span>
                    <span>
                      {filledCount}/{completenessFields.length} fields
                    </span>
                  </div>
                  <Progress
                    value={completeness}
                    aria-label="Scenario completeness"
                    className="new-scenario__progress"
                  />
                </div>

                <FormField
                  control={scenarioForm.control}
                  name="name"
                  rules={{
                    validate: (value) =>
                      String(value ?? "").trim().length > 0 ||
                      "Enter a scenario name.",
                  }}
                  render={({ field }) => (
                    <FormItem className="new-scenario__field">
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="e.g. Capital Planning 2027"
                        />
                      </FormControl>
                      <FormDescription>
                        Choose a name for this scenario.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={scenarioForm.control}
                  name="currency"
                  render={({ field }) => (
                    <FormItem className="new-scenario__field">
                      <FormLabel>Currency</FormLabel>
                      <FormControl>
                        <RadioGroup
                          value={field.value}
                          onValueChange={field.onChange}
                          className="new-scenario__radios"
                          aria-label="Scenario currency"
                        >
                          {["SEK", "USD", "EUR"].map((code) => (
                            <label
                              key={code}
                              htmlFor={`currency-${code}`}
                              className="new-scenario__radio"
                            >
                              <RadioGroupItem
                                id={`currency-${code}`}
                                value={code}
                                className="new-scenario__radio-item"
                              />
                              {code}
                            </label>
                          ))}
                        </RadioGroup>
                      </FormControl>
                      <FormDescription>
                        Select the scenario currency.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="new-scenario__row">
                  <FormField
                    control={scenarioForm.control}
                    name="periodFrom"
                    render={({ field }) => (
                      <FormItem className="new-scenario__field">
                        <FormLabel>Period start</FormLabel>
                        <FormControl>
                          <Input {...field} type="date" />
                        </FormControl>
                        <FormDescription>Optional start date.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={scenarioForm.control}
                    name="periodTo"
                    rules={{
                      validate: (value) => {
                        const from = scenarioForm.getValues("periodFrom");
                        return (
                          !value ||
                          !from ||
                          value >= from ||
                          "End date must be on or after the start date."
                        );
                      },
                    }}
                    render={({ field }) => (
                      <FormItem className="new-scenario__field">
                        <FormLabel>Period end</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="date"
                            min={scenarioForm.watch("periodFrom") || undefined}
                          />
                        </FormControl>
                        <FormDescription>Optional end date.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={scenarioForm.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem className="new-scenario__field">
                      <FormLabel>Notes</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          rows={3}
                          maxLength={NOTES_MAX}
                          placeholder="Optional notes about this scenario"
                        />
                      </FormControl>
                      <FormDescription>
                        {String(field.value ?? "").length} / {NOTES_MAX}
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Separator className="separator" />

                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" variant="outline">
                      Cancel
                    </Button>
                  </DialogClose>
                  <Button type="submit">Create scenario</Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>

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
    </TooltipProvider>
  );
}

export default App;
