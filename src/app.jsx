import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { mockUser } from "./mockUser.js";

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

function App() {
  const [signedIn, setSignedIn] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [accent, setAccent] = useState(70);
  const [titleSize, setTitleSize] = useState(32);

  const [cashflows, setCashflows] = useState([
    { t: 0, amount: -10000 },
    { t: 5, amount: 2500 },
    { t: 10, amount: 15000 },
  ]);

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
      theme === "dark" ? "#000" : "#f5f5f5"
    );
    document.documentElement.style.setProperty(
      "--text-color",
      theme === "dark" ? "#00ff66" : "#003300"
    );
  }, [theme]);

  useEffect(() => {
    const green = Math.min(255, 100 + accent);

    document.documentElement.style.setProperty(
      "--accent-color",
      `rgb(0, ${green}, 102)`
    );
  }, [accent]);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--title-size",
      `${titleSize}px`
    );
  }, [titleSize]);

  if (!signedIn) {
    return (
      <AuthLayout
        icon={Mail}
        title="Welcome back"
        subtitle="Sign in to your FlowForge account"
        footer="© 2026 FlowForge"
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSignedIn(true);
          }}
        >
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Your password"
            required
          />

          <button type="submit">Sign in</button>

          <button type="button">
            <GoogleIcon />
            Continue with Google
          </button>
        </form>
      </AuthLayout>
    );
  }

  return (
    <main>
      <p className="px-4 py-3 text-foreground">
        Welcome, {mockUser.name}
      </p>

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