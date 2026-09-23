import { useEffect, useState } from "react";
import { mockUser } from "./mockUser.js";

import {
  Box,
  Button,
  Menu,
  MenuDivider,
  MenuGroup,
  MenuItem,
} from "./components/UI/Menu.jsx";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./components/UI/accordion.jsx";

import LanguageSwitcher from "./components/languageswitcher.jsx";
import AppearanceControls from "./components/appearancecontrols.jsx";
import RequestBuilder from "./components/requestbuilder.jsx";
import EmptyState from "./components/emptystate.jsx";
import DataTable from "./components/datatable.jsx";
import TableDemo from "./components/tabledemo.jsx";
import TypographyDemo from "./components/typographydemo.jsx";
import AuthLayout from "./components/AuthLayout.jsx";
import CapitalStudio from "./components/CapitalStudio.jsx";
import CashFlowTimeline from "./components/CashFlowTimeline.jsx";
import GoldCurrencyStrip from "./components/GoldCurrencyStrip.jsx";
import GoogleIcon from "./components/GoogleIcon.jsx";
import HeroHeader from "./components/HeroHeader.jsx";
import LoanAmortizationChart from "./components/LoanAmortizationChart.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import Logotype from "./assets/Logotype.svg";

function App() {
  const [signedIn, setSignedIn] = useState(false);
  const [authPage, setAuthPage] = useState("login");
  const [theme, setTheme] = useState("dark");
  const [accent, setAccent] = useState(70);
  const [titleSize, setTitleSize] = useState(32);

  const [cashflows, setCashflows] = useState([
    { t: 0, amount: -10000 },
    { t: 5, amount: 2500 },
    { t: 10, amount: 15000 },
  ]);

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
    const green = Math.min(255, 100 + accent);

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

  if (!signedIn && authPage === "forgot-password") {
    return (
      <ForgotPassword
        onBackToLogin={() => setAuthPage("login")}
      />
    );
  }

  if (!signedIn) {
    return (
      <AuthLayout
        logo={Logotype}
        title="Welcome back"
        subtitle="Sign in to your FlowForge account"
        footer={
          <span>
            © 2026 FlowForge
          </span>
        }
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSignedIn(true);
          }}
        >
          <fieldset className="form-section">
            <legend>Account details</legend>

            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Your password"
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              className="auth-back-link"
              onClick={() => setAuthPage("forgot-password")}
            >
              Forgot password?
            </button>
          </fieldset>

          <fieldset className="form-section">
            <legend>Sign-in options</legend>

            <button className="auth-submit" type="submit">
              Sign in
            </button>

            <button className="auth-google" type="button">
              <GoogleIcon />
              <span>Continue with Google</span>
            </button>
          </fieldset>
        </form>
      </AuthLayout>
    );
  }

  return (
    <main
      style={{
        width: "100%",
        maxWidth: "100%",
        minWidth: 0,
        overflowX: "hidden",
        padding: "0.75rem",
      }}
    >
      <Box
        css={{
          backgroundColor: "surface",
          padding: "medium",
          borderRadius: "medium",
        }}
        style={{
          width: "100%",
          minWidth: 0,
          boxSizing: "border-box",
          position: "relative",
          zIndex: 100,
          backgroundColor: "#000",
        }}
      >
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            width: "100%",
            minWidth: 0,
            gap: "0.75rem",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              flex: "1 1 12rem",
              minWidth: 0,
              gap: "0.5rem",
            }}
          >
            <img
              src={Logotype}
              alt="FlowForge"
              style={{
                display: "block",
                width: "clamp(30px, 10vw, 48px)",
                height: "auto",
                flex: "0 0 auto",
              }}
            />

            <span
              aria-hidden="true"
              style={{
                alignSelf: "center",
                width: "2px",
                height: "clamp(32px, 7vw, 56px)",
                flex: "0 0 auto",
                backgroundColor: "#00ff66",
                borderRadius: "999px",
                opacity: 0.95,
              }}
            />

            <span
              style={{
                minWidth: 0,
                overflow: "hidden",
                color: "#fff",
                fontSize: "0.75rem",
                lineHeight: 1.2,
                whiteSpace: "nowrap",
                textOverflow: "ellipsis",
              }}
            >
              Welcome, {mockUser.name}
            </span>
          </div>

          <Menu
            trigger={
              <Button
                style={{
                  flex: "0 0 auto",
                  padding: "4px 7px",
                  color: "#fff",
                  background: "transparent",
                  border: "0.5px solid rgba(245, 245, 240, 0.6)",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "0.7rem",
                  fontWeight: "bold",
                  whiteSpace: "nowrap",
                }}
              >
                Menu
              </Button>
            }
          >
            <MenuGroup title="Actions">
              <MenuItem id="duplicate">Duplicate</MenuItem>
              <MenuItem id="edit">Edit</MenuItem>
              <MenuItem id="delete">Delete</MenuItem>
            </MenuGroup>

            <MenuDivider />

            <MenuGroup title="Connections">
              <MenuItem id="customer">View customer</MenuItem>
              <MenuItem id="subscription">View subscription</MenuItem>
              <MenuItem id="account">View account</MenuItem>
            </MenuGroup>
          </Menu>
        </header>
      </Box>

      <HeroHeader
        scenario={{
          subtitle: "Evaluate investment decisions",
          description:
            "Explore how timing and compounding affect capital.",
        }}
        npvValue={5000}
        ear={0.0725}
        compounding="annual"
      />

      <GoldCurrencyStrip
        gold={gold}
        amount={10000}
        currencyCode="SEK"
      />

      <CapitalStudio />

      <LoanAmortizationChart loan={loan} />

      <Accordion type="single" collapsible>
        <AccordionItem value="loan">
          <AccordionTrigger>Loan details</AccordionTrigger>
          <AccordionContent>
            Principal, interest, and remaining balance information.
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <CashFlowTimeline
        cashflows={cashflows}
        setCashflows={setCashflows}
        rate={0.05}
        compounding="annual"
        maxT={20}
      />

      <TypographyDemo />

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
      <TableDemo />
    </main>
  );
}

export default App;