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

function App() {
  const [signedIn, setSignedIn] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [accent, setAccent] = useState(70);
  const [titleSize, setTitleSize] = useState(32);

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
        </form>
      </AuthLayout>
    );
  }

  return (
    <main>
      <p>Welcome, {mockUser.name}</p>

      <CapitalStudio />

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