import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../components/utils";
import {
  SCENARIO_LIST,
  SCENARIOS,
  LOAN_SCENARIOS,
  fetchScenario,
  fetchMarketTicker,
  fetchGoldRates,
} from "../lib/mockData.js";
import { exportCSV, exportJSON } from "../lib/excelExports.js";

import UtilityRail from "../components/UtilityRail.jsx";
import HeroHeader from "../components/HeroHeader.jsx";
import ParameterConsole from "../components/ParameterConsole.jsx";
import CashFlowTimeline from "../components/CashFlowTimeline.jsx";
import ValuationMatrix from "../components/ValuationMatrix.jsx";
import SpreadsheetGrid from "../components/SpreadsheetGrid.jsx";
import MobileBottomBar from "../components/MobileBottomBar.jsx";
import GoldCurrencyStrip from "../components/GoldCurrencyStrip.jsx";
import LoanWorkbench from "../components/LoanWorkbench.jsx";
import CapitalStudio from "../components/CapitalStudio.jsx";
import NpvAlertStrip from "../components/NpvAlertStrip.jsx";

const TABS = [
  { id: "valuation", label: "Valuation Lab" },
  { id: "loan", label: "Loan Workbench" },
  { id: "studio", label: "Capital Studio" },
];

function discount(amount, rate, time, compounding) {
  return compounding === "continuous"
    ? amount * Math.exp(-rate * time)
    : amount / (1 + rate) ** time;
}

function calculateNPV(rate, cashflows, compounding) {
  return cashflows.reduce(
    (total, cashflow) =>
      total + discount(cashflow.amount, rate, cashflow.t, compounding),
    0,
  );
}

function calculateEAR(apr, frequency, compounding) {
  if (compounding === "continuous" || frequency === Infinity) {
    return Math.exp(apr) - 1;
  }

  return (1 + apr / frequency) ** frequency - 1;
}

export default function Home() {
  const [tab, setTab] = useState("valuation");
  const [activeKey, setActiveKey] = useState("m_and_a");
  const [scenario, setScenario] = useState(SCENARIOS.m_and_a);
  const [params, setParams] = useState(SCENARIOS.m_and_a.params);
  const [cashflows, setCashflows] = useState(SCENARIOS.m_and_a.cashflows);
  const [annuity, setAnnuity] = useState(SCENARIOS.m_and_a.annuity);
  const [marketRates, setMarketRates] = useState(SCENARIOS.m_and_a.marketRates);
  const [compounding, setCompounding] = useState(
    SCENARIOS.m_and_a.params.compounding,
  );
  const [ticker, setTicker] = useState([]);
  const [gold, setGold] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadScenario() {
      setLoading(true);

      try {
        const data = await fetchScenario(activeKey);
        if (!data || cancelled) return;

        setScenario(data);
        setParams(data.params);
        setCashflows(data.cashflows);
        setAnnuity(data.annuity);
        setMarketRates(data.marketRates);
        setCompounding(data.params.compounding);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadScenario();

    return () => {
      cancelled = true;
    };
  }, [activeKey]);

  useEffect(() => {
    fetchMarketTicker()
      .then(setTicker)
      .catch(() => setTicker([]));
    fetchGoldRates()
      .then(setGold)
      .catch(() => setGold(null));
  }, []);

  const rate = params.discountRate;
  const ear = calculateEAR(
    marketRates.apr,
    marketRates.compoundingPerYear,
    compounding,
  );
  const npvValue = calculateNPV(rate, cashflows, compounding);
  const maxT = Math.max(10, ...cashflows.map((cashflow) => cashflow.t));

  function handleExportExcel() {
    const rows = [
      ["t", "Label", "Cash Flow", "Present Value"],
      ...cashflows.map((cashflow) => [
        cashflow.t,
        cashflow.label,
        cashflow.amount,
        discount(cashflow.amount, rate, cashflow.t, compounding).toFixed(2),
      ]),
      [],
      ["NPV", "", "", npvValue.toFixed(2)],
      ["EAR", "", "", `${(ear * 100).toFixed(4)}%`],
      ["Discount Rate", "", "", `${(rate * 100).toFixed(4)}%`],
      ["Tax Rate", "", "", `${(params.taxRate * 100).toFixed(4)}%`],
      [],
      ["Gold spot USD/oz", "", "", gold?.spotUSD ?? ""],
      ...(gold?.currencies ?? []).map((currency) => [
        currency.code,
        "per oz",
        "",
        currency.perOz,
      ]),
      [],
      [
        "Loan",
        "Purchase",
        "Use",
        "Asset",
        "Principal",
        "Rate",
        "Years",
        "Annual income",
      ],
      ...LOAN_SCENARIOS.map((loan) => [
        loan.name,
        loan.purchase,
        loan.use,
        loan.assetCategory,
        loan.principal,
        loan.annualRate,
        loan.years,
        loan.annualIncome,
      ]),
    ];

    exportCSV(`flowforge_${activeKey}_${Date.now()}.csv`, rows);
  }

  function handleExportJSON() {
    exportJSON(`flowforge_${activeKey}_${Date.now()}.json`, {
      timestamp: new Date().toISOString(),
      activeTab: tab,
      scenario: scenario.name,
      params,
      marketRates,
      derived: {
        ear,
        continuousRate: Math.log1p(rate),
        npv: npvValue,
      },
      cashflows,
      annuity,
      goldStandard: gold,
      loans: LOAN_SCENARIOS,
    });
  }

  return (
    <div className="relative min-h-screen bg-background pb-14 text-foreground lg:pb-0">
      <div className="pointer-events-none fixed inset-0 stripe-mesh opacity-[0.35]" />

      <UtilityRail
        scenarios={SCENARIO_LIST}
        activeKey={activeKey}
        onSelect={setActiveKey}
        ticker={ticker}
        onExportExcel={handleExportExcel}
        onExportJSON={handleExportJSON}
        compounding={compounding}
        setCompounding={setCompounding}
      />

      {tab === "valuation" && (
        <HeroHeader
          scenario={scenario}
          npvValue={npvValue}
          ear={ear}
          compounding={compounding}
        />
      )}

      {loading && (
        <div className="animate-pulse px-4 py-2 text-mono text-[10px] text-primary">
          // loading scenario payload…
        </div>
      )}

      <div className="glass sticky top-12 z-30 border-b border-border">
        <div className="scrollbar-thin flex h-10 items-center gap-1 overflow-x-auto px-3 sm:px-4">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`whitespace-nowrap rounded-full border px-3 py-1 text-mono text-[11px] transition-all ${
                tab === item.id
                  ? "border-primary/40 bg-primary/15 text-primary"
                  : "border-transparent text-muted-foreground hover:bg-surface-raised hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <Link to={createPageUrl("home")}>Home</Link>

      <div className="space-y-4 p-3 sm:p-4">
        <GoldCurrencyStrip gold={gold} />

        {tab === "valuation" && (
          <>
            <NpvAlertStrip />

            <div className="-mx-3 hidden lg:flex sm:-mx-4">
              <aside className="glass sticky top-[6.5rem] mx-3 h-[calc(100vh-6.5rem)] w-80 shrink-0 rounded-xl border-r border-border sm:mx-4">
                <ParameterConsole params={params} setParams={setParams} />
              </aside>

              <main className="min-w-0 flex-1 space-y-4 px-3 sm:px-4">
                <CashFlowTimeline
                  cashflows={cashflows}
                  setCashflows={setCashflows}
                  rate={rate}
                  compounding={compounding}
                  maxT={maxT}
                />
                <div className="grid grid-cols-2 gap-4">
                  <ValuationMatrix
                    cashflows={cashflows}
                    params={params}
                    annuity={annuity}
                    compounding={compounding}
                  />
                  <SpreadsheetGrid
                    cashflows={cashflows}
                    setCashflows={setCashflows}
                    params={params}
                    marketRates={marketRates}
                  />
                </div>
              </main>
            </div>

            <div className="space-y-3 lg:hidden">
              <CashFlowTimeline
                cashflows={cashflows}
                setCashflows={setCashflows}
                rate={rate}
                compounding={compounding}
                maxT={maxT}
              />
              <ValuationMatrix
                cashflows={cashflows}
                params={params}
                annuity={annuity}
                compounding={compounding}
              />
              <SpreadsheetGrid
                cashflows={cashflows}
                setCashflows={setCashflows}
                params={params}
                marketRates={marketRates}
              />
            </div>
          </>
        )}

        {tab === "loan" && <LoanWorkbench />}
        {tab === "studio" && <CapitalStudio />}
      </div>

      <MobileBottomBar
        params={params}
        cashflows={cashflows}
        marketRates={marketRates}
        onExportExcel={handleExportExcel}
        onExportJSON={handleExportJSON}
      >
        <div className="glass overflow-hidden rounded-xl border border-border">
          <ParameterConsole params={params} setParams={setParams} />
        </div>
      </MobileBottomBar>
    </div>
  );
}
