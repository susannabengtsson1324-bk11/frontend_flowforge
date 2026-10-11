// src/components/LoanSpotlight.jsx
import { useEffect, useMemo, useState } from "react";
import {
  continuousOutstandingBalance,
  earFromAPR,
  effectivePeriodRate,
  fmtPct,
  loanPMT,
  outstandingBalance,
} from "../lib/finance.js";
import { makeCurrencyFormatter } from "../lib/loanMath.js";
import { LOAN_SCENARIOS } from "../lib/loanSpotlightData.js";
import { ToggleGroup, ToggleGroupItem } from "./UI/togglegroup.jsx";
import GoldCurrencyStrip from "./GoldCurrencyStrip.jsx";
import LoanBalanceCurve from "./LoanBalanceTab.jsx";

// Stat tile (same panel as the Loan Workbench stats)
function Stat({ label, value, tone, sub }) {
  return (
    <div className="lw__stat">
      <div className="lw__label">{label}</div>
      <div className={`lw__big${tone ? ` lw__value--${tone}` : ""}`}>
        {value}
      </div>
      {sub && <p className="lw__note">{sub}</p>}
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
    <div className="pc__slider">
      <div className="pc__slider-head">
        <label htmlFor={id} className="pc__label">
          {label}
        </label>
        <span className={`pc__value lw__value--${tone}`}>{format(value)}</span>
      </div>
      <input
        id={id}
        type="range"
        className={`thin-range ls__range${tone === "out" ? " ls__range--orange" : ""}`}
        min={min}
        max={max}
        step={step}
        value={value}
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
  language,
  goldRates,
}) {
  const fmtMoney = useMemo(
    () => makeCurrencyFormatter(language, currency),
    [language, currency],
  );

  // "Current loan" mirrors the loan chosen in the rest of the demo.
  const scenarios = useMemo(() => {
    const current = {
      id: "current",
      name: appLoan?.name || "Current loan",
      principal: Number(appLoan?.principal) || 250000,
      annualRate: Number(appLoan?.annualRate) || 0.055,
      years: Number(appLoan?.years) || 20,
      frequency:
        Number(appLoan?.frequency) > 0 ? Number(appLoan.frequency) : 12,
    };
    return [current, ...LOAN_SCENARIOS];
  }, [appLoan]);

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
    <div className="lw">
      {/* Gold standard strip, sized to the loan being looked at */}
      <GoldCurrencyStrip
        gold={goldRates}
        amount={loan.principal}
        currencyCode={currency}
      />

      {/* Top bar: title + loan selector */}
      <div className="lw__bar">
        <span className="lw__pipe" aria-hidden="true" />
        <h2 className="lw__title">Loan Spotlight</h2>
        <span className="ls__hint">
          select record → derivation steps forward
        </span>
        <div className="lw__scenarios">
          {scenarios.map((l) => (
            <button
              key={l.id}
              type="button"
              className="lw__button"
              aria-pressed={loan.id === l.id}
              onClick={() => setLoanId(l.id)}
            >
              {l.name}
            </button>
          ))}
        </div>
      </div>

      {/* Derivation chain: APR → period rate → EAR → payment */}
      <div className="lw__stats">
        <Stat
          label="Stated APR"
          value={fmtPct(apr, 4)}
          sub={`${F}×/yr compounding`}
        />
        <Stat
          label="Period Rate"
          value={fmtPct(periodRate, 4)}
          sub={`APR ÷ ${F}`}
        />
        <Stat
          label="EAR"
          value={fmtPct(ear, 4)}
          tone="in"
          sub={
            compounding === "continuous"
              ? `r_cont = ${fmtPct(rCont, 4)}`
              : "(1+r/m)^m − 1"
          }
        />
        <Stat
          label="Payment"
          value={fmtMoney(pmt, 0)}
          tone="out"
          sub="per period"
        />
      </div>

      {/* Dynamic query controls */}
      <section className="lw__card" aria-labelledby="ls-controls-title">
        <h3 id="ls-controls-title" className="lw__card-title">
          Dynamic query
        </h3>
        <div className="pc__sliders">
          <RangeField
            id="spotlight-apr"
            label="Stated APR"
            value={apr}
            min={0}
            max={0.15}
            step={0.0005}
            onChange={setApr}
            format={(v) => fmtPct(v, 2)}
          />
          <RangeField
            id="spotlight-term"
            label="Term (years)"
            value={years}
            min={1}
            max={40}
            step={1}
            tone="out"
            onChange={(v) => {
              setYears(v);
              setPaymentsMade(0);
            }}
            format={(v) => `${v}y`}
          />
        </div>

        <div className="ls__mode">
          <span className="lw__label">Discounting</span>
          <ToggleGroup
            variant="outline"
            aria-label="Discounting mode"
            value={compounding}
            onValueChange={setCompounding}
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
          <span className="ls__formula">
            {compounding === "continuous"
              ? "PV = (P / r) · [1 − e^{−rT}]"
              : "PV = pmt · [1 − (1+r)^{−(n−k)}] / r"}
          </span>
        </div>
      </section>

      {/* Balance scrubber */}
      <section className="lw__card" aria-labelledby="ls-scrubber-title">
        <h3 id="ls-scrubber-title" className="lw__card-title">
          Balance scrubber
        </h3>
        <RangeField
          id="spotlight-paid"
          label="Payments made"
          value={k}
          min={0}
          max={n}
          step={1}
          tone="out"
          onChange={(v) => setPaymentsMade(Math.round(v))}
          format={() => `${k} / ${n}`}
        />

        <div className="lw__stats">
          <Stat
            label="Outstanding Balance"
            value={fmtMoney(balance, 0)}
            tone="out"
            sub={
              compounding === "continuous"
                ? "PV of continuous stream"
                : `PV of ${remainingPayments} payments`
            }
          />
          <Stat
            label="Remaining Payments"
            value={remainingPayments}
            sub={`${fmtPct(remainingPayments / n, 1)} of term`}
          />
          <Stat
            label="Paid Down"
            value={fmtMoney(paidDown, 0)}
            tone="in"
            sub={`${fmtPct(paidDown / loan.principal, 1)} of principal`}
          />
        </div>
      </section>

      <LoanBalanceCurve
        data={chartData}
        currentMonth={k}
        compounding={compounding}
        format={fmtMoney}
      />
    </div>
  );
}
