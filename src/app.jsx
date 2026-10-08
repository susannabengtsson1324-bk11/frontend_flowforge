import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Toaster, toast } from "sonner";

import { mockUser } from "./mockUser.js";
import { exportCSV, exportJSON } from "./lib/excelExports.js";
import { resetPassword } from "./lib/authApi.js";

import { AspectRatio } from "./components/UI/AspectRatio.jsx";
import { Button } from "./components/UI/button.jsx";
import { Checkbox } from "./components/UI/checkbox.jsx";
import { Input } from "./components/UI/input.jsx";
import { Label } from "./components/UI/label.jsx";
import { Progress } from "./components/UI/progress.jsx";
import { RadioGroup, RadioGroupItem } from "./components/UI/radiogroup.jsx";
import { ResponsiveImage } from "./components/UI/responsive-image.jsx";
import { Image } from "./components/UI/Image.jsx";
import { Separator } from "./components/UI/seperator.jsx";
import { Slider } from "./components/UI/slider.jsx";
import { Switch } from "./components/UI/switch.jsx";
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
  AlertDialogTrigger,
} from "./components/UI/alertbox.jsx";
import { Alert, AlertDescription, AlertTitle } from "./components/UI/alert.jsx";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./components/UI/breadcrumbs.jsx";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./components/UI/card.jsx";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./components/UI/carousel.jsx";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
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
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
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
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./components/UI/drawer.jsx";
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
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "./components/UI/hover-card.jsx";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "./components/UI/input-otp.jsx";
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
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./components/UI/pagination.jsx";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./components/UI/popover.jsx";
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
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "./components/UI/sb_menubar--top.jsx";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./components/UI/collapsible.jsx";

import MobileBottomBar from "./components/MobileBottomBar.jsx";
import NpvAlertStrip from "./components/NpvAlertStrip.jsx";
import ParameterConsole from "./components/ParameterConsole.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import SpreadsheetGrid from "./components/SpreadsheetGrid.jsx";
import UtilityRail from "./components/UtilityRail.jsx";
import ValuationMatrix from "./components/ValuationMatrix.jsx";
import Register from "./pages/Register.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import LogIn from "./pages/LogIn.jsx";
import OAuthConsent from "./pages/OAuthConsent.jsx";
import AppearanceControls from "./components/appearancecontrols.jsx";
import CapitalStudio from "./components/CapitalStudio.jsx";
import CashFlowTimeline from "./components/CashFlowTimeline.jsx";
import DataTable from "./components/datatable.jsx";
import EmptyState from "./components/emptystate.jsx";
import GoldCurrencyStrip from "./components/GoldCurrencyStrip.jsx";
import HeroHeader from "./components/HeroHeader.jsx";
import LanguageSwitcher from "./components/languageswitcher.jsx";
import LoanAmortizationChart from "./components/LoanAmortizationChart.jsx";
import LoanWorkbench from "./components/LoanWorkbench.jsx";
import RequestBuilder from "./components/requestbuilder.jsx";
import TableDemo from "./components/tabledemo.jsx";
import TypographyDemo from "./components/typographydemo.jsx";
import SidebarSection from "./components/SidebarSection.jsx";
import SidebarCalendar from "./components/SidebarCalender.jsx";

import Logotype from "./assets/FlowForge-1.svg";
import ProfileMini from "./assets/Logotype-6.svg";
import CalendarButtonImage from "./assets/calender-button.png";
import InvestmentImage from "./assets/Logotype-3.svg";
import FlowForgeWordmark from "./assets/FlowForgeWordmark.svg";
import TechnologyGreenLinesBackground from "./assets/technology-green-lines-background.jpg";
import PageNotFound from "./lib/PageNotFound.jsx";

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
  const [checkboxChecked, setCheckboxChecked] = useState(false);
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
  const [newScenario, setNewScenario] = useState({
    name: "",
    currency: "SEK",
    periodFrom: "",
    periodTo: "",
  });

  const handleCreateScenario = (event) => {
    event.preventDefault();
    if (!newScenario.name.trim()) return;

    console.log("Scenario created", newScenario);
    setCurrency(newScenario.currency);
    setNewScenarioOpen(false);
    setNewScenario({ name: "", currency: "SEK", periodFrom: "", periodTo: "" });
  };

  const [cashflows, setCashflows] = useState([
    { t: 0, amount: -10000 },
    { t: 5, amount: 2500 },
    { t: 10, amount: 15000 },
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

  const form = useForm({
    defaultValues: { email: "" },
  });

  const onSubmit = (values) => {
    console.log("Submitted:", values);
  };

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

  const chartData = [
    { year: 0, balance: 250000 },
    { year: 5, balance: 213000 },
    { year: 10, balance: 164000 },
    { year: 15, balance: 99000 },
    { year: 20, balance: 0 },
  ];

  const loan = {
    principal: 250000,
    annualRate: 0.055,
    years: 20,
    frequency: 12,
  };

  const gold = {
    spotUSD: 2650.75,
    asOf: new Date().toISOString(),
    currencies: [
      { code: "SEK", flag: "🇸🇪", perOz: 28500 },
      { code: "USD", flag: "🇺🇸", perOz: 2650.75 },
      { code: "EUR", flag: "🇪🇺", perOz: 2450.2 },
    ],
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
      <img
        id="profile-mini"
        src={ProfileMini}
        alt="Profile"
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

  if (isLoginPage || !signedIn) {
    return (
      <LogIn
        onLogin={() => setSignedIn(true)}
        onForgotPassword={() => navigate("/forgot-password")}
      />
    );
  }

  return (
    <SidebarProvider>
      <ScrollToTop />
      <Toaster />

      <Sidebar collapsible="icon">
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
                  <MenubarItem onSelect={() => console.log("Exported CSV")}>
                    CSV
                  </MenubarItem>
                  <MenubarItem onSelect={() => console.log("Exported PDF")}>
                    PDF
                  </MenubarItem>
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
        </Menubar>

        <SidebarHeader className="flex-row items-center gap-1 px-2">
          <SidebarTrigger className="h-6 w-6 rounded-md border border-white" />
          <img
            src={FlowForgeWordmark}
            alt="FlowForge"
            width="160"
            height="32"
            className="h-8 w-40 object-contain"
          />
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
                  <select
                    value={language}
                    onChange={(event) => setLanguage(event.target.value)}
                  >
                    <option value="en">English</option>
                    <option value="sv">Svenska</option>
                  </select>
                </label>

                <label className="sb__field">
                  <span>Currency Settings</span>
                  <select
                    value={currency}
                    onChange={(event) => setCurrency(event.target.value)}
                  >
                    <option value="SEK">SEK</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                  </select>
                </label>

                <span className="sb__field-label">Calendar</span>
                <SidebarCalendar range={period} onChange={setPeriod} />

                <Button
                  type="button"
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

          {activeWorkspace === "valuation" && (
            <SidebarGroup>
              <SidebarGroupLabel>Valuation Lab</SidebarGroupLabel>
              <SidebarGroupContent>
                <ParameterConsole params={params} setParams={setParams} />
              </SidebarGroupContent>
            </SidebarGroup>
          )}

          <SidebarGroup>
            <SidebarGroupLabel className="sb__workspace">
              Scenario notes
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <Textarea
                id="sidebar-scenario-notes"
                aria-label="Scenario notes"
                placeholder="Add notes..."
                rows={3}
                className="sb__notes mx-2 w-[calc(100%-1rem)]"
              />
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter>
          <SidebarSeparator />
          <Breadcrumb className="sb__breadcrumb">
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
          <span>FlowForge dashboard</span>
        </SidebarFooter>
      </Sidebar>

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
            <div
              role="group"
              aria-label="Compounding mode"
              className="flex shrink-0 items-center gap-1"
            >
              {["discrete", "continuous"].map((mode) => {
                const selected = params.compounding === mode;

                return (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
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
                    className={`utility-rail__scenario h-9 shrink-0 rounded border px-3 text-[10px] font-medium transition-colors ${
                      selected ? "utility-rail__scenario--active" : ""
                    }`}
                  >
                    {mode === "discrete" ? "Discrete" : "Continuous"}
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-3 text-[10px]">
              <span>
                <span className="rate-metric-label">EAR</span>{" "}
                <strong className="rate-metric-value">9.690%</strong>
              </span>
              <span>
                <span className="rate-metric-label">APR</span>{" "}
                <strong className="rate-metric-value">9.240%</strong>
              </span>
              <span>
                <span className="rate-metric-label">Rf</span>{" "}
                <strong className="rate-metric-value">3.800%</strong>
              </span>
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
                className="flex h-auto w-full flex-wrap justify-start gap-2 rounded-lg bg-transparent p-0"
              >
                {[
                  { value: "valuation", label: "Valuation Lab" },
                  { value: "loan", label: "Loan Workbench" },
                  { value: "studio", label: "Capital Studio" },
                ].map(({ value, label }) => (
                  <TabsTrigger
                    key={value}
                    value={value}
                    className={`utility-rail__scenario h-9 shrink-0 rounded border px-3 text-[10px] font-medium transition-colors ${
                      activeWorkspace === value
                        ? "utility-rail__scenario--active"
                        : ""
                    }`}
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
                  <NpvAlertStrip />
                  <CashFlowTimeline
                    cashflows={cashflows}
                    setCashflows={setCashflows}
                    rate={annualRate}
                    compounding={params.compounding}
                    maxT={Math.max(
                      10,
                      ...cashflows.map((flow) => Number(flow.t) || 0),
                    )}
                  />
                  <ValuationMatrix
                    cashflows={cashflows}
                    params={params}
                    annuity={{ n: 20, pmt: 5000, growth: 0.02 }}
                  />
                  <SpreadsheetGrid
                    cashflows={cashflows}
                    setCashflows={setCashflows}
                    params={params}
                    marketRates={{
                      apr: annualRate,
                      compoundingPerYear: periodsPerYear,
                    }}
                  />
                </div>
              </TabsContent>

              <TabsContent value="loan" className="mt-4">
                <GoldCurrencyStrip
                  gold={gold}
                  amount={10000}
                  currencyCode="SEK"
                />

                <div className="mt-4">
                  <LoanWorkbench
                    loan={selectedLoan}
                    onLoanChange={setSelectedLoan}
                  />
                </div>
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
                    <TabsList
                      aria-label="Scenario sections"
                      className="flex h-auto w-full flex-wrap justify-start gap-2 rounded-lg bg-transparent p-0"
                    >
                      {[
                        { value: "overview", label: "Overview" },
                        { value: "cash-flow", label: "Cash flow" },
                        { value: "loan", label: "Loan" },
                      ].map(({ value, label }) => (
                        <TabsTrigger
                          key={value}
                          value={value}
                          className={`utility-rail__scenario h-9 shrink-0 rounded border px-3 text-[10px] font-medium transition-colors ${
                            activeStudioSection === value
                              ? "utility-rail__scenario--active"
                              : ""
                          }`}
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

                <div
                  className="my-5 w-full max-w-md rounded-xl border border-white/10 bg-black/40 p-4 shadow-lg"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <label
                      htmlFor="investment-slider"
                      className="text-sm font-medium text-white"
                    >
                      Investment allocation
                    </label>
                    <output
                      htmlFor="investment-slider"
                      className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-sm font-semibold text-emerald-300"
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

                  <div className="mt-2 flex justify-between text-[10px] text-white/50">
                    <span>0%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div className="mt-4">
                  <CapitalStudio />
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>

        <Dialog open={newScenarioOpen} onOpenChange={setNewScenarioOpen}>
          <DialogContent size="sm">
            <form onSubmit={handleCreateScenario} className="new-scenario">
              <DialogHeader>
                <DialogTitle>New scenario</DialogTitle>
                <DialogDescription>
                  Name your scenario and choose its currency and period.
                </DialogDescription>
              </DialogHeader>

              <div className="new-scenario__field">
                <Label htmlFor="scenario-name">Name</Label>
                <Input
                  id="scenario-name"
                  value={newScenario.name}
                  placeholder="e.g. Capital Planning 2027"
                  required
                  onChange={(event) =>
                    setNewScenario((s) => ({ ...s, name: event.target.value }))
                  }
                />
              </div>

              <div className="new-scenario__field">
                <Label htmlFor="scenario-currency">Currency</Label>
                <select
                  id="scenario-currency"
                  value={newScenario.currency}
                  onChange={(event) =>
                    setNewScenario((s) => ({
                      ...s,
                      currency: event.target.value,
                    }))
                  }
                >
                  <option value="SEK">SEK</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </div>

              <div className="new-scenario__field">
                <Label htmlFor="scenario-from">Period</Label>
                <div className="new-scenario__row">
                  <Input
                    id="scenario-from"
                    type="date"
                    aria-label="Period start"
                    value={newScenario.periodFrom}
                    onChange={(event) =>
                      setNewScenario((s) => ({
                        ...s,
                        periodFrom: event.target.value,
                      }))
                    }
                  />
                  <Input
                    id="scenario-to"
                    type="date"
                    aria-label="Period end"
                    min={newScenario.periodFrom}
                    value={newScenario.periodTo}
                    onChange={(event) =>
                      setNewScenario((s) => ({
                        ...s,
                        periodTo: event.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </DialogClose>
                <Button type="submit">Create scenario</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        <Separator className="my-4 h-px bg-gray-400" />

        <div className="my-4 w-full max-w-xs">
          <label htmlFor="investment-slider">
            Investment allocation: {sliderValue[0]}%
          </label>
          <Slider
            id="investment-slider"
            aria-label="Investment allocation"
            min={0}
            max={100}
            step={1}
            value={sliderValue}
            onValueChange={setSliderValue}
          />
        </div>

        <Link to="/#capital">Capital planning</Link>

        <Tabs defaultValue="overview" className="my-6">
          <TabsList aria-label="Scenario sections">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="cash-flow">Cash flow</TabsTrigger>
            <TabsTrigger value="loan">Loan</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            Review your scenario assumptions and investment allocation.
          </TabsContent>
          <TabsContent value="cash-flow">
            {cashflows.length} cash-flow entries in this scenario.
          </TabsContent>
          <TabsContent value="loan">
            Loan principal: ${loan.principal.toLocaleString()} at{" "}
            {(loan.annualRate * 100).toFixed(2)}% annual interest.
          </TabsContent>
        </Tabs>

        <ResizablePanelGroup
          orientation="horizontal"
          className="my-4 rounded-md border"
          style={{ height: "180px" }}
        >
          <ResizablePanel defaultSize={50} minSize={25}>
            <div style={{ padding: "1rem" }}>Scenario overview</div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={50} minSize={25}>
            <div style={{ padding: "1rem" }}>Analysis details</div>
          </ResizablePanel>
        </ResizablePanelGroup>

        <div>
          <Label htmlFor="demo-input">Click this label</Label>
          <Input id="demo-input" placeholder="The label focuses this input" />
        </div>

        <Label htmlFor="verification-code">Verification code</Label>
        <InputOTP
          id="verification-code"
          maxLength={6}
          value={otp}
          onChange={setOtp}
          aria-label="One-time password"
        >
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>

        <p>Code: {otp}</p>

        <Button type="button" disabled={otp.length !== 6} onClick={verifyOtp}>
          Verify code
        </Button>

        {otpMessage && <p>{otpMessage}</p>}

        <Progress
          value={(otp.length / 6) * 100}
          aria-label="Verification code completion"
          className="my-2"
        />
        <p>{otp.length} of 6 digits entered</p>

        <Image
          src={InvestmentImage}
          alt="Investment scenario"
          width="1024"
          height="576"
        />

        <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
          <CommandInput placeholder="Search actions..." />
          <CommandList>
            <CommandEmpty>No actions found.</CommandEmpty>
            <CommandGroup heading="Actions">
              <CommandItem onSelect={() => setCommandOpen(false)}>
                Open dashboard
              </CommandItem>
              <CommandItem onSelect={() => setCommandOpen(false)}>
                Adjust capital
              </CommandItem>
              <CommandItem onSelect={() => setCommandOpen(false)}>
                View loan chart
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>

        <Sheet>
          <SheetTrigger asChild>
            <Button type="button" variant="outline">
              Open settings sheet
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Scenario settings</SheetTitle>
              <SheetDescription>
                Adjust settings for this FlowForge scenario.
              </SheetDescription>
            </SheetHeader>
            <SheetFooter>
              <SheetClose asChild>
                <Button type="button">Done</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>

        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline" type="button">
              Open drawer
            </Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>FlowForge drawer</DrawerTitle>
              <DrawerDescription>
                This drawer slides up from the bottom of the screen.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button type="button">Close</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            margin: "1rem 0",
          }}
        >
          <Checkbox
            id="checkbox-test"
            checked={checkboxChecked}
            onCheckedChange={setCheckboxChecked}
          />
          <label htmlFor="checkbox-test" style={{ color: "var(--text-color)" }}>
            Test checkbox {checkboxChecked ? "(checked)" : "(unchecked)"}
          </label>
        </div>

        <Collapsible>
          <CollapsibleTrigger asChild>
            <Button variant="outline">Show scenario details</Button>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <Card style={{ marginTop: "0.75rem" }}>
              <CardHeader>
                <CardTitle>Scenario details</CardTitle>
                <CardDescription>
                  Review the assumptions used in this scenario.
                </CardDescription>
              </CardHeader>
              <CardContent>
                Principal: ${loan.principal.toLocaleString()} · Rate:{" "}
                {(loan.annualRate * 100).toFixed(2)}%
              </CardContent>
            </Card>
          </CollapsibleContent>
        </Collapsible>

        <Card>
          <CardHeader>
            <CardTitle>Loan balance</CardTitle>
            <CardDescription>
              Illustrative balance over the loan term.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{ balance: { label: "Balance", color: "#00ff66" } }}
              style={{ minHeight: "260px" }}
            >
              <AreaChart data={chartData} accessibilityLayer>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" tickFormatter={(year) => `${year}y`} />
                <YAxis
                  tickFormatter={(value) => `$${Math.round(value / 1000)}k`}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  dataKey="balance"
                  type="monotone"
                  stroke="var(--color-balance)"
                  fill="var(--color-balance)"
                  fillOpacity={0.18}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <HoverCard>
          <HoverCardTrigger asChild>
            <Button variant="outline" type="button">
              Hover for scenario details
            </Button>
          </HoverCardTrigger>
          <HoverCardContent>
            <strong>Scenario details</strong>
            <p>
              Review how timing, compounding, and interest affect your capital.
            </p>
          </HoverCardContent>
        </HoverCard>

        <ContextMenu>
          <ContextMenuTrigger asChild>
            <section
              style={{
                margin: "1rem 0",
                padding: "1.5rem",
                color: "#fff",
                background: "#111",
                border: "1px dashed var(--accent-color)",
                borderRadius: "0.5rem",
              }}
            >
              Right-click this area to test the context menu.
              {contextOptionEnabled && (
                <p style={{ color: "var(--accent-color)", marginBottom: 0 }}>
                  Context option enabled.
                </p>
              )}
            </section>
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuLabel>Scenario actions</ContextMenuLabel>
            <ContextMenuSeparator />
            <ContextMenuItem onSelect={() => console.log("Dashboard selected")}>
              Open dashboard
            </ContextMenuItem>
            <ContextMenuItem onSelect={() => console.log("Capital selected")}>
              Adjust capital
            </ContextMenuItem>
            <ContextMenuCheckboxItem
              checked={contextOptionEnabled}
              onCheckedChange={setContextOptionEnabled}
            >
              Enable scenario option
            </ContextMenuCheckboxItem>
          </ContextMenuContent>
        </ContextMenu>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline">Show alert dialog</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm action</AlertDialogTitle>
              <AlertDialogDescription>
                This is a demo alert dialog. Choose an option to continue.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => console.log("Confirmed")}>
                Continue
              </AlertDialogAction>
            </AlertDialogFooter>
            <Alert variant="destructive">
              <AlertTitle>Something went wrong</AlertTitle>
              <AlertDescription>Please try again.</AlertDescription>
            </Alert>
          </AlertDialogContent>
        </AlertDialog>

        <Carousel aria-label="Scenario options" opts={{ loop: false }}>
          <CarouselContent>
            <CarouselItem>
              <Card>{/* Scenario content */}</Card>
            </CarouselItem>
            <CarouselItem>
              <Card>{/* Another scenario */}</Card>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>

        <CashFlowTimeline
          cashflows={cashflows}
          setCashflows={setCashflows}
          rate={0.05}
          compounding={compoundingFrequency}
          maxT={20}
        />

        <SpreadsheetGrid
          cashflows={cashflows}
          setCashflows={setCashflows}
          params={params}
          marketRates={{
            apr: loan.annualRate,
            compoundingPerYear: loan.frequency,
          }}
        />

        <ValuationMatrix
          cashflows={cashflows}
          params={params}
          annuity={{
            n: 20,
            pmt: 5000,
            growth: 0.02,
          }}
        />

        <AspectRatio ratio={16 / 9}>
          <ResponsiveImage
            src={Logotype}
            alt="FlowForge logo"
            fittingType="fit"
            style={{ width: "100%", height: "100%" }}
          />
        </AspectRatio>

        <TypographyDemo />

        <section className="module">
          <h2 className="subtitle subtitle-large">Example form</h2>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <FormField
                control={form.control}
                name="email"
                rules={{ required: "Email is required" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>Enter your email address.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">Submit</Button>
            </form>
          </Form>
        </section>

        <AppearanceControls
          theme={theme}
          setTheme={setTheme}
          accent={accent}
          setAccent={setAccent}
          titleSize={titleSize}
          setTitleSize={setTitleSize}
        />

        <LanguageSwitcher />
        <RequestBuilder />
        <EmptyState />
        <DataTable />

        <section className="my-6">
          <h2 className="mb-3 text-lg font-semibold">Cash-flow schedule</h2>
          <Table>
            <TableCaption>Projected cash flows by year.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Year</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cashflows.map((cashflow) => (
                <TableRow key={cashflow.t}>
                  <TableCell>{cashflow.t}</TableCell>
                  <TableCell>
                    {cashflow.t === 0 ? "Initial investment" : "Projected"}
                  </TableCell>
                  <TableCell className="text-right">
                    {cashflow.amount.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>

        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#previous" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#page-1">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#page-2" isActive>
                2
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#page-3">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#next" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>

        <TableDemo />
        <MobileBottomBar />
      </SidebarInset>
    </SidebarProvider>
  );
}

export default App;
