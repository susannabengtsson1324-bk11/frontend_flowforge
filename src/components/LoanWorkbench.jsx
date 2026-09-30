import { useState } from "react";
import {
  annualPayment,
  loanSchedule,
  comfortBands,
  riskIndex,
  fmtCurrency,
  fmtPct,
} from "../lib/finance.js";
import { LOAN_SCENARIOS } from "../lib/mockData.js";
import LoanAmortizationChart from "./LoanAmortizationChart.jsx";

function Stat({ label, value, accent = "text-foreground" }) {
  return (
    <div className="min-w-0 rounded-lg border border-border bg-surface-raised/40 px-3 py-2.5">
      <div className="text-mono text-[9px] uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className={`mt-0.5 break-words font-mono-data text-base ${accent}`}>
        {value}
      </div>
    </div>
  );
}

export default function LoanWorkbench() {
  const [loan, setLoan] = useState(() => LOAN_SCENARIOS[0] ?? null);

  if (!loan) {
    return (
      <section className="rounded-xl border border-border glass p-4">
        <p className="text-sm text-muted-foreground">
          No loan scenarios are available.
        </p>
      </section>
    );
  }

  const monthly = loanSchedule(
    loan.principal,
    loan.annualRate,
    loan.years,
    loan.frequency,
  ).pmt;

  const annual = annualPayment(
    loan.principal,
    loan.annualRate,
    loan.years,
    loan.frequency,
  );

  const comfort = comfortBands(annual, loan.annualIncome);
  const risk = riskIndex(loan.annualRate, loan.years, comfort.ratio);
  const monthlyIncome = loan.annualIncome / 12;
  const disposableAfter = monthlyIncome - monthly;
  const incomeBurden = monthlyIncome > 0 ? monthly / monthlyIncome : 0;

  const payoffDate = new Date(
    Date.now() + loan.years * 365.25 * 24 * 60 * 60 * 1000,
  ).toLocaleDateString("sv-SE", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const bandColor =
    comfort.color === "success"
      ? "text-success"
      : comfort.color === "warning"
        ? "text-warning"
        : "text-destructive";

  const comfortWidth = Number.isFinite(comfort.ratio)
    ? Math.max(0, Math.min((comfort.ratio / 0.5) * 100, 100))
    : 0;

  const riskWidth = Number.isFinite(risk)
    ? Math.max(0, Math.min(risk * 100, 100))
    : 0;

  return (
    <section className="min-w-0 space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border glass px-4 py-3 shadow-soft">
        <span className="h-3 w-1 shrink-0 rounded-full gradient-bar" />
        <span className="mr-2 text-mono text-[11px] uppercase tracking-wider text-foreground">
          Loan Workbench
        </span>

        {LOAN_SCENARIOS.map((scenario) => (
          <button
            key={scenario.id}
            type="button"
            aria-pressed={loan.id === scenario.id}
            onClick={() => setLoan(scenario)}
            className={`rounded-full border px-3 py-1 text-mono text-[11px] transition-colors ${
              loan.id === scenario.id
                ? "border-primary/40 bg-primary/15 text-primary shadow-glow-purple"
                : "border-transparent text-muted-foreground hover:bg-surface-raised hover:text-foreground"
            }`}
          >
            {scenario.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat
          label="Annual Payment"
          value={fmtCurrency(annual, 0)}
          accent="text-primary"
        />
        <Stat label="Monthly Payment" value={fmtCurrency(monthly, 0)} />
        <Stat label="Payoff Date" value={payoffDate} accent="text-secondary" />
        <Stat label="Life Length" value={`${loan.years} yrs`} />
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-3 lg:grid-cols-3">
        <section className="min-w-0 rounded-xl border border-border glass p-4 shadow-soft">
          <h2 className="mb-2 text-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Purchase &amp; Categorization
          </h2>
          <dl className="space-y-1.5 text-sm">
            <div>
              <dt className="inline text-muted-foreground">Purchase: </dt>
              <dd className="inline break-words text-foreground">{loan.purchase}</dd>
            </div>
            <div>
              <dt className="inline text-muted-foreground">Use: </dt>
              <dd className="inline break-words text-foreground">{loan.use}</dd>
            </div>
            <div>
              <dt className="inline text-muted-foreground">Asset category: </dt>
              <dd className="inline break-words text-primary">
                {loan.assetCategory}
              </dd>
            </div>
            <div>
              <dt className="inline text-muted-foreground">Principal: </dt>
              <dd className="inline font-mono-data text-foreground">
                {fmtCurrency(loan.principal, 0)}
              </dd>
            </div>
            <div>
              <dt className="inline text-muted-foreground">Rate / term: </dt>
              <dd className="inline font-mono-data text-foreground">
                {fmtPct(loan.annualRate, 3)} · {loan.years}y
              </dd>
            </div>
          </dl>
        </section>

        <section className="min-w-0 rounded-xl border border-border glass p-4 shadow-soft">
          <h2 className="mb-2 text-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Tomorrow&apos;s Spending
          </h2>
          <dl className="space-y-1.5 text-sm">
            <div>
              <dt className="inline text-muted-foreground">Monthly income: </dt>
              <dd className="inline font-mono-data text-foreground">
                {fmtCurrency(monthlyIncome, 0)}
              </dd>
            </div>
            <div>
              <dt className="inline text-muted-foreground">Monthly payment: </dt>
              <dd className="inline font-mono-data text-destructive">
                {fmtCurrency(monthly, 0)}
              </dd>
            </div>
            <div>
              <dt className="inline text-muted-foreground">Disposable after: </dt>
              <dd className="inline font-mono-data text-success">
                {fmtCurrency(disposableAfter, 0)}
              </dd>
            </div>
            <div>
              <dt className="inline text-muted-foreground">Burden of income: </dt>
              <dd className="inline font-mono-data text-foreground">
                {fmtPct(incomeBurden, 3)}
              </dd>
            </div>
          </dl>
        </section>

        <section className="min-w-0 rounded-xl border border-border glass p-4 shadow-soft">
          <h2 className="mb-2 text-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Comfortability Threshold
          </h2>
          <div className={`font-mono-data text-lg ${bandColor}`}>
            {comfort.band} · {fmtPct(comfort.ratio, 3)}
          </div>

          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-surface-raised"
            role="meter"
            aria-label="Payment comfort ratio"
            aria-valuemin={0}
            aria-valuemax={50}
            aria-valuenow={
              Number.isFinite(comfort.ratio)
                ? Math.max(0, Math.min(comfort.ratio * 100, 50))
                : 0
            }
          >
            <div
              className="h-full gradient-bar"
              style={{ width: `${comfortWidth}%` }}
            />
          </div>

          <p className="mt-3 text-mono text-[10px] text-muted-foreground">
            ≤28% comfortable · ≤36% stretched · &gt;36% overextended
          </p>

          <div className="mt-3 border-t border-border pt-3">
            <div className="text-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Calculated Risk
            </div>
            <div className="mt-1 flex items-center gap-2">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-raised">
                <div
                  className="h-full bg-destructive/70"
                  style={{ width: `${riskWidth}%` }}
                />
              </div>
              <span className="font-mono-data text-sm text-destructive">
                {fmtPct(risk, 1)}
              </span>
            </div>
            <p className="mt-2 text-mono text-[10px] text-muted-foreground">
              {loan.riskNote}
            </p>
          </div>
        </section>
      </div>

      <LoanAmortizationChart loan={loan} />
    </section>
  );
}
