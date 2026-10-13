// src/components/loan-spotlight.jsx
import { useEffect, useId, useMemo, useState } from "react";
import {
  continuousOutstandingBalance,
  earFromAPR,
  effectivePeriodRate,
  fmtPct,
  loanPMT,
  outstandingBalance,
} from "../lib/finance.js";
// NOTE: these two files must be renamed to lowercase with hyphens:
//   loanMath.js          -> loan-math.js
//   loanSpotlightData.js -> loan-spotlight-data.js
import { makeCurrencyFormatter } from "../lib/currency-formatter.js";
import { loanText } from "../lib/loan-presets.js";
import { LOAN_SCENARIOS, scenarioName } from "../lib/loan-spotlight-data.js";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group.jsx";
import GoldCurrencyStrip from "./gold-currency-strip.jsx";
import LoanBalanceCurve from "./loan-balance-tab.jsx";

const TEXT = {
  en: {
    title: "Loan Spotlight",
    hint: "select record → derivation steps forward",
    selectLoan: "Select loan",
    currentLoan: "Current loan",
    statedApr: "Stated APR",
    compoundingPerYear: (f) => `${f}×/yr compounding`,
    periodRate: "Period Rate",
    aprDividedBy: (f) => `APR ÷ ${f}`,
    ear: "EAR",
    payment: "Payment",
    perPeriod: "per period",
    dynamicQuery: "Dynamic query",
    term: "Term (years)",
    yearSuffix: "y",
    discounting: "Discounting",
    discountingMode: "Discounting mode",
    discrete: "Discrete",
    continuous: "Continuous",
    scrubber: "Balance scrubber",
    paymentsMade: "Payments made",
    outstanding: "Outstanding Balance",
    pvContinuous: "PV of continuous stream",
    pvPayments: (n) => `PV of ${n} payments`,
    remaining: "Remaining Payments",
    ofTerm: "of term",
    paidDown: "Paid Down",
    ofPrincipal: "of principal",
  },
  sv: {
    title: "Lånfokus",
    hint: "välj post → härledningen följer med",
    selectLoan: "Välj lån",
    currentLoan: "Aktuellt lån",
    statedApr: "Nominell ränta (APR)",
    compoundingPerYear: (f) => `${f}×/år ränta-på-ränta`,
    periodRate: "Periodränta",
    aprDividedBy: (f) => `APR ÷ ${f}`,
    ear: "Effektiv årsränta",
    payment: "Betalning",
    perPeriod: "per period",
    dynamicQuery: "Dynamisk fråga",
    term: "Löptid (år)",
    yearSuffix: " år",
    discounting: "Diskontering",
    discountingMode: "Diskonteringsläge",
    discrete: "Diskret",
    continuous: "Kontinuerlig",
    scrubber: "Saldoreglage",
    paymentsMade: "Gjorda betalningar",
    outstanding: "Kvarvarande skuld",
    pvContinuous: "Nuvärde av kontinuerligt flöde",
    pvPayments: (n) => `Nuvärde av ${n} betalningar`,
    remaining: "Återstående betalningar",
    ofTerm: "av löptiden",
    paidDown: "Amorterat",
    ofPrincipal: "av lånebeloppet",
  },
};

// Stat tile (same panel as the Loan Workbench stats).
// Rendered as a term/description pair, so it must sit inside a <dl>.
function Stat({ label, value, tone, sub }) {
  return (
    <div className="loan-workbench__stat">
      <dt className="loan-workbench__label">{label}</dt>
      <dd
        className={`loan-workbench__big${tone ? ` loan-workbench__value--${tone}` : ""}`}
      >
        {value}
      </dd>
      {sub && <dd className="loan-workbench__note">{sub}</dd>}
    </div>
  );
}

// Range input styled like the Parameter Console sliders
function RangeField({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  tone = "in",
}) {
  return (
    <div className="parameter-console__slider">
      <div className="parameter-console__slider-head">
        <label htmlFor={id} className="parameter-console__label">
          {label}
        </label>
        <span
          className={`parameter-console__value loan-workbench__value--${tone}`}
        >
          {format(value)}
        </span>
      </div>
      <input
        id={id}
        type="range"
        className={`thin-range loan-spotlight__range${tone === "out" ? " loan-spotlight__range--orange" : ""}`}
        min={min}
        max={max}
        step={step}
        value={value}
        // Screen readers read the formatted value ("20 y", "12 / 240")
        // instead of the raw number.
        aria-valuetext={format(value)}
        onChange={(event) => onChange(parseFloat(event.target.value))}
      />
    </div>
  );
}

/**
 * Props (all come from App.jsx)
 *  loan        - the loan selected elsewhere in the demo (Loan Workbench)
 *  params      - valuation parameters (params.compounding sets the initial mode)
 *  currency    - sidebar currency ("SEK" | "USD" | "EUR")
 *  language    - sidebar language ("en" | "sv")
 *  goldRates   - from useGoldRates(), shown in the strip at the top
 */
export default function LoanSpotlight({
  loan: appLoan,
  params,
  currency,
  language = "en",
  goldRates,
}) {
  const text = TEXT[language] ?? TEXT.en;
  const titleId = useId();

  const fmtMoney = useMemo(
    () => makeCurrencyFormatter(language, currency),
    [language, currency],
  );

  // "Current loan" mirrors the loan chosen in the rest of the demo.
  const scenarios = useMemo(() => {
    const current = {
      id: "current",
      // The app loan keeps its name inside `text` (see loan-presets.js).
      name:
        loanText(appLoan, language).name || appLoan?.name || text.currentLoan,
      principal: Number(appLoan?.principal) || 250000,
      annualRate: Number(appLoan?.annualRate) || 0.055,
      years: Number(appLoan?.years) || 20,
      frequency:
        Number(appLoan?.frequency) > 0 ? Number(appLoan.frequency) : 12,
    };
    return [current, ...LOAN_SCENARIOS];
  }, [appLoan, language, text.currentLoan]);

  const [loanId, setLoanId] = useState("current");
  const loan = scenarios.find((l) => l.id === loanId) ?? scenarios[0];

  const [apr, setApr] = useState(loan.annualRate);
  const [years, setYears] = useState(loan.years);
  const [compounding, setCompounding] = useState(
    params?.compounding === "continuous" ? "continuous" : "discrete",
  );
  const [paymentsMade, setPaymentsMade] = useState(0);

  // Reset the sliders when a different loan is selected or the app loan changes.
  useEffect(() => {
    setApr(loan.annualRate);
    setYears(loan.years);
    setPaymentsMade(0);
  }, [loan.id, loan.annualRate, loan.years]);

  // Follow the compounding mode set in the Valuation Lab.
  useEffect(() => {
    setCompounding(
      params?.compounding === "continuous" ? "continuous" : "discrete",
    );
  }, [params?.compounding]);

  const F = loan.frequency;
  const n = Math.max(1, Math.round(years * F));
  const periodRate = effectivePeriodRate(apr, F);
  const ear = earFromAPR(apr, F);
  const pmt = loanPMT(loan.principal, periodRate, n);
  const rCont = Math.log(1 + ear);
  const annualPaymentRate = pmt * F;

  const k = Math.min(paymentsMade, n);
  const remainingPayments = n - k;
  const yearsRemaining = remainingPayments / F;

  const balanceDiscrete = outstandingBalance(pmt, periodRate, n, k);
  const balanceContinuous = continuousOutstandingBalance(
    annualPaymentRate,
    rCont,
    yearsRemaining,
  );
  const balance =
    compounding === "continuous" ? balanceContinuous : balanceDiscrete;
  const paidDown = Math.max(0, loan.principal - balance);

  const chartData = useMemo(() => {
    const points = [];
    const step = Math.max(1, Math.round(n / 120));
    for (let m = 0; m <= n; m += step) {
      const bd = outstandingBalance(pmt, periodRate, n, m);
      const bc = continuousOutstandingBalance(
        annualPaymentRate,
        rCont,
        (n - m) / F,
      );
      points.push({
        month: m,
        balance: compounding === "continuous" ? bc : bd,
        altBalance: compounding === "continuous" ? bd : bc,
      });
    }
    return points;
  }, [n, pmt, periodRate, rCont, annualPaymentRate, F, compounding]);

  return (
    <section className="loan-workbench" aria-labelledby={titleId}>
      {/* Gold standard strip, sized to the loan being looked at */}
      <GoldCurrencyStrip
        gold={goldRates}
        amount={loan.principal}
        currencyCode={currency}
      />

      {/* Top bar: title + loan selector */}
      <header className="loan-workbench__bar">
        <span className="loan-workbench__pipe" aria-hidden="true" />
        <h2 id={titleId} className="loan-workbench__title">
          {text.title}
        </h2>
        <span className="loan-spotlight__hint">{text.hint}</span>
        <div
          className="loan-workbench__scenarios"
          role="group"
          aria-label={text.selectLoan}
        >
          {scenarios.map((l) => (
            <button
              key={l.id}
              type="button"
              className="loan-workbench__button"
              aria-pressed={loan.id === l.id}
              onClick={() => setLoanId(l.id)}
            >
              {scenarioName(l, language)}
            </button>
          ))}
        </div>
      </header>

      {/* Derivation chain: APR → period rate → EAR → payment */}
      <dl className="loan-workbench__stats">
        <Stat
          label={text.statedApr}
          value={fmtPct(apr, 4)}
          sub={text.compoundingPerYear(F)}
        />
        <Stat
          label={text.periodRate}
          value={fmtPct(periodRate, 4)}
          sub={text.aprDividedBy(F)}
        />
        <Stat
          label={text.ear}
          value={fmtPct(ear, 4)}
          tone="in"
          sub={
            compounding === "continuous"
              ? `r_cont = ${fmtPct(rCont, 4)}`
              : "(1+r/m)^m − 1"
          }
        />
        <Stat
          label={text.payment}
          value={fmtMoney(pmt, 0)}
          tone="out"
          sub={text.perPeriod}
        />
      </dl>

      {/* Dynamic query controls */}
      <section
        className="loan-workbench__card"
        aria-labelledby="loan-spotlight-controls-title"
      >
        <h3
          id="loan-spotlight-controls-title"
          className="loan-workbench__card-title"
        >
          {text.dynamicQuery}
        </h3>
        <div className="parameter-console__sliders">
          <RangeField
            id="spotlight-apr"
            label={text.statedApr}
            value={apr}
            min={0}
            max={0.15}
            step={0.0005}
            onChange={setApr}
            format={(v) => fmtPct(v, 2)}
          />
          <RangeField
            id="spotlight-term"
            label={text.term}
            value={years}
            min={1}
            max={40}
            step={1}
            tone="out"
            onChange={(v) => {
              setYears(v);
              setPaymentsMade(0);
            }}
            format={(v) => `${v}${text.yearSuffix}`}
          />
        </div>

        <div className="loan-spotlight__mode">
          <span className="loan-workbench__label">{text.discounting}</span>
          <ToggleGroup
            variant="outline"
            aria-label={text.discountingMode}
            value={compounding}
            // Radix single toggle groups send "" when the active item is
            // clicked again; ignore that so one option always stays selected.
            onValueChange={(v) => v && setCompounding(v)}
          >
            <ToggleGroupItem
              value="discrete"
              className="utility-rail__scenario"
            >
              {text.discrete}
            </ToggleGroupItem>
            <ToggleGroupItem
              value="continuous"
              className="utility-rail__scenario"
            >
              {text.continuous}
            </ToggleGroupItem>
          </ToggleGroup>
          <span className="loan-spotlight__formula">
            {compounding === "continuous"
              ? "PV = (P / r) · [1 − e^{−rT}]"
              : "PV = pmt · [1 − (1+r)^{−(n−k)}] / r"}
          </span>
        </div>
      </section>

      {/* Balance scrubber */}
      <section
        className="loan-workbench__card"
        aria-labelledby="loan-spotlight-scrubber-title"
      >
        <h3
          id="loan-spotlight-scrubber-title"
          className="loan-workbench__card-title"
        >
          {text.scrubber}
        </h3>
        <RangeField
          id="spotlight-paid"
          label={text.paymentsMade}
          value={k}
          min={0}
          max={n}
          step={1}
          tone="out"
          onChange={(v) => setPaymentsMade(Math.round(v))}
          format={() => `${k} / ${n}`}
        />

        <dl className="loan-workbench__stats">
          <Stat
            label={text.outstanding}
            value={fmtMoney(balance, 0)}
            tone="out"
            sub={
              compounding === "continuous"
                ? text.pvContinuous
                : text.pvPayments(remainingPayments)
            }
          />
          <Stat
            label={text.remaining}
            value={remainingPayments}
            sub={`${fmtPct(remainingPayments / n, 1)} ${text.ofTerm}`}
          />
          <Stat
            label={text.paidDown}
            value={fmtMoney(paidDown, 0)}
            tone="in"
            sub={`${fmtPct(paidDown / loan.principal, 1)} ${text.ofPrincipal}`}
          />
        </dl>
      </section>

      <LoanBalanceCurve
        data={chartData}
        currentMonth={k}
        compounding={compounding}
        language={language}
        format={fmtMoney}
      />
    </section>
  );
}
