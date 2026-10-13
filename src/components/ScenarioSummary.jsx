import { useId } from "react";
import { ArrowRight } from "lucide-react";
import {
  annualPayment,
  calculateIrr,
  fmtCurrency,
  fmtPct,
} from "../lib/finance.js";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./UI/tabs.jsx";

const LABELS = {
  en: {
    title: "Scenario summary",
    nav: "Scenario sections",
    overview: "Overview",
    cashFlow: "Cash flow",
    loan: "Loan",
    entries: "Cash-flow entries",
    npv: "NPV",
    irr: "IRR",
    net: "Net cash flow",
    initial: "Initial investment",
    principal: "Loan principal",
    rate: "Interest rate",
    term: "Term",
    years: (n) => `${n} years`,
    // The value shown is the total paid per year, not a count of payments.
    payment: "Annual payment",
    overviewIntro:
      "Your scenario at a glance. Open a section to see the details.",
    openValuation: "Open Valuation Lab",
    openLoan: "Open Loan Workbench",
  },
  sv: {
    title: "Scenariosammanfattning",
    nav: "Scenariodelar",
    overview: "Översikt",
    cashFlow: "Kassaflöde",
    loan: "Lån",
    entries: "Kassaflöden",
    npv: "Nettonuvärde",
    irr: "Internränta (IRR)",
    net: "Nettokassaflöde",
    initial: "Startinvestering",
    principal: "Lånebelopp",
    rate: "Ränta",
    term: "Löptid",
    years: (n) => `${n} år`,
    payment: "Årlig betalning",
    overviewIntro:
      "Ditt scenario i korthet. Öppna en del för att se detaljerna.",
    openValuation: "Öppna värderingslabbet",
    openLoan: "Öppna låneverktyget",
  },
};

function Stat({ label, value, tone = "neutral" }) {
  return (
    <div className="scenario-summary__stat">
      <dt className="scenario-summary__label">{label}</dt>
      <dd
        className={`scenario-summary__value scenario-summary__value--${tone}`}
      >
        {value}
      </dd>
    </div>
  );
}

export default function ScenarioSummary({
  id,
  language = "en",
  section,
  onSectionChange,
  cashflows = [],
  npv = 0,
  loan,
  onOpenWorkspace,
}) {
  const text = LABELS[language] ?? LABELS.en;
  const titleId = useId();
  const net = cashflows.reduce(
    (sum, flow) => sum + (Number(flow.amount) || 0),
    0,
  );
  const initial = Math.abs(
    Number(cashflows.find((flow) => Number(flow.t) === 0)?.amount) || 0,
  );
  const irr = calculateIrr(cashflows);
  const yearlyPayment = loan
    ? annualPayment(loan.principal, loan.annualRate, loan.years, loan.frequency)
    : NaN;

  const tone = (value) => (value < 0 ? "out" : "in");

  const sections = [
    { value: "overview", label: text.overview },
    { value: "cash-flow", label: text.cashFlow },
    { value: "loan", label: text.loan },
  ];

  // The block had no heading, so it was missing from the page outline.
  // The h2 is visually hidden; the tabs below stay as they were.
  return (
    <section aria-labelledby={titleId}>
      <h2 id={titleId} className="sr-only">
        {text.title}
      </h2>

      <Tabs
        id={id}
        value={section}
        onValueChange={onSectionChange}
        className="scenario-summary"
      >
        <TabsList aria-label={text.nav}>
          {sections.map(({ value, label }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="utility-rail__scenario"
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="overview" className="scenario-summary__panel">
          <p className="scenario-summary__intro">{text.overviewIntro}</p>
          <dl className="scenario-summary__stats">
            <Stat label={text.npv} value={fmtCurrency(npv)} tone={tone(npv)} />
            <Stat label={text.net} value={fmtCurrency(net)} tone={tone(net)} />
            {loan && (
              <Stat
                label={text.payment}
                value={fmtCurrency(yearlyPayment)}
                tone="neutral"
              />
            )}
          </dl>
        </TabsContent>

        <TabsContent value="cash-flow" className="scenario-summary__panel">
          <dl className="scenario-summary__stats">
            <Stat
              label={text.entries}
              value={String(cashflows.length)}
              tone="neutral"
            />
            <Stat
              label={text.initial}
              value={fmtCurrency(initial)}
              tone="out"
            />
            <Stat label={text.net} value={fmtCurrency(net)} tone={tone(net)} />
            <Stat label={text.npv} value={fmtCurrency(npv)} tone={tone(npv)} />
            <Stat label={text.irr} value={fmtPct(irr, 2)} tone="neutral" />
          </dl>
          <button
            type="button"
            className="scenario-summary__link"
            onClick={() => onOpenWorkspace?.("valuation")}
          >
            {text.openValuation}
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </TabsContent>

        <TabsContent value="loan" className="scenario-summary__panel">
          {loan ? (
            <dl className="scenario-summary__stats">
              <Stat
                label={text.principal}
                value={fmtCurrency(loan.principal)}
                tone="neutral"
              />
              <Stat
                label={text.rate}
                value={fmtPct(loan.annualRate, 2)}
                tone="neutral"
              />
              <Stat
                label={text.term}
                value={text.years(loan.years)}
                tone="neutral"
              />
              <Stat
                label={text.payment}
                value={fmtCurrency(yearlyPayment)}
                tone="out"
              />
            </dl>
          ) : null}
          <button
            type="button"
            className="scenario-summary__link"
            onClick={() => onOpenWorkspace?.("loan")}
          >
            {text.openLoan}
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </TabsContent>
      </Tabs>
    </section>
  );
}
