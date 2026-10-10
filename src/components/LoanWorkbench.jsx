import { useState } from "react";
import {
  annualPayment,
  loanSchedule,
  comfortBands,
  riskIndex,
  fmtCurrency,
  fmtPct,
} from "../lib/finance.js";
import { LOAN_PRESETS, loanText } from "../lib/loanPresets.js";
import LoanAmortizationChart from "./LoanAmortizationChart.jsx";

function Stat({ label, value, tone = "in" }) {
  return (
    <div className="lw__stat">
      <div className="lw__label">{label}</div>
      <div className={`lw__value lw__value--${tone}`}>{value}</div>
    </div>
  );
}

function Field({ label, value, tone }) {
  return (
    <div className="lw__field">
      <dt className="lw__label">{label}</dt>
      <dd className={`lw__text ${tone ? `lw__value--${tone}` : ""}`}>
        {value}
      </dd>
    </div>
  );
}

export default function LoanWorkbench({
  loan: loanProp,
  language = "en",
  onLoanChange,
}) {
  const [internalLoan, setInternalLoan] = useState(
    () => LOAN_PRESETS[0] ?? null,
  );

  const loan = loanProp ?? internalLoan;
  const copy = loanText(loan, language);

  const setLoan = (next) => {
    setInternalLoan(next);
    onLoanChange?.(next);
  };

  if (!loan) {
    return (
      <section className="lw">
        <div className="lw__card">
          <p className="lw__note">No loan scenarios are available.</p>
        </div>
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
  const bandTone = comfort.color === "success" ? "in" : "out";

  const payoff = new Date();
  payoff.setMonth(payoff.getMonth() + Math.round(loan.years * 12));
  const payoffDate = payoff.toLocaleDateString("sv-SE", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const comfortPercent = Number.isFinite(comfort.ratio)
    ? Math.max(0, Math.min(comfort.ratio * 100, 50))
    : 0;
  const comfortWidth = Number.isFinite(comfort.ratio)
    ? Math.max(0, Math.min((comfort.ratio / 0.5) * 100, 100))
    : 0;

  const riskWidth = Number.isFinite(risk)
    ? Math.max(0, Math.min(risk * 100, 100))
    : 0;

  return (
    <section className="lw">
      <div className="lw__bar">
        <span className="lw__pipe" />
        <h2 className="lw__title">Loan Workbench</h2>

        <div className="lw__scenarios">
          {LOAN_PRESETS.map((scenario) => (
            <button
              key={scenario.id}
              type="button"
              aria-pressed={loan.id === scenario.id}
              onClick={() => setLoan(scenario)}
              className="lw__button"
            >
              {loanText(scenario, language).name}
            </button>
          ))}
        </div>
      </div>

      <div className="lw__stats">
        <Stat
          label="Annual Payment"
          value={fmtCurrency(annual, 0)}
          tone="out"
        />
        <Stat
          label="Monthly Payment"
          value={fmtCurrency(monthly, 0)}
          tone="out"
        />
        <Stat label="Payoff Date" value={payoffDate} tone="in" />
        <Stat label="Life Length" value={`${loan.years} yrs`} tone="in" />
      </div>

      <div className="lw__grid">
        <section className="lw__card">
          <h3 className="lw__card-title">Purchase &amp; Categorization</h3>
          <dl className="lw__list">
            <Field label="Purchase"             value={copy.purchase} />
                        <Field label="Use" value={copy.use} />
            <Field
              label="Asset category"
                          value={copy.assetCategory}
              tone="in"
            />
            <Field
              label="Principal"
              value={fmtCurrency(loan.principal, 0)}
              tone="in"
            />
            <Field
              label="Rate / term"
              value={`${fmtPct(loan.annualRate, 3)} · ${loan.years}y`}
              tone="out"
            />
          </dl>
        </section>

        <section className="lw__card">
          <h3 className="lw__card-title">Tomorrow&apos;s Spending</h3>
          <dl className="lw__list">
            <Field
              label="Monthly income"
              value={fmtCurrency(monthlyIncome, 0)}
              tone="in"
            />
            <Field
              label="Monthly payment"
              value={fmtCurrency(monthly, 0)}
              tone="out"
            />
            <Field
              label="Disposable after"
              value={fmtCurrency(disposableAfter, 0)}
              tone={disposableAfter >= 0 ? "in" : "out"}
            />
            <Field
              label="Burden of income"
              value={fmtPct(incomeBurden, 3)}
              tone="out"
            />
          </dl>
        </section>

        <section className="lw__card">
          <h3 className="lw__card-title">Comfortability Threshold</h3>
          <div className={`lw__big lw__value--${bandTone}`}>
            {comfort.band} · {fmtPct(comfort.ratio, 3)}
          </div>

          <div
            className="lw__meter"
            role="meter"
            aria-label="Payment comfort ratio"
            aria-valuemin={0}
            aria-valuemax={50}
            aria-valuenow={comfortPercent}
            aria-valuetext={`${comfortPercent.toFixed(1)}% of income, ${comfort.band}`}
          >
            <div className="lw__fill" style={{ width: `${comfortWidth}%` }} />
          </div>

          <p className="lw__note">
            ≤28% comfortable · ≤36% stretched · &gt;36% overextended
          </p>

          <div className="lw__risk">
            <div className="lw__label">Calculated Risk</div>
            <div className="lw__risk-row">
              <div className="lw__meter lw__meter--grow">
                <div
                  className="lw__fill lw__fill--out"
                  style={{ width: `${riskWidth}%` }}
                />
              </div>
              <span className="lw__value lw__value--out">
                {fmtPct(risk, 1)}
              </span>
            </div>
            <p className="lw__note">{copy.riskNote}</p>
          </div>
        </section>
      </div>

      <LoanAmortizationChart loan={loan} />
    </section>
  );
}
