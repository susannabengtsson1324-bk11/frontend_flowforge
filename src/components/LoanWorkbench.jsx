import { useId, useState } from "react";
import {
  annualPayment,
  loanSchedule,
  comfortBands,
  riskIndex,
  fmtCurrency,
  fmtPct,
} from "../lib/finance.js";
// NOTE: rename loanPresets.js -> loan-presets.js
import { LOAN_PRESETS, loanText } from "../lib/loan-presets.js";
import LoanAmortizationChart from "./loanamortizationchart.jsx";
import { Meter } from "./UI/meter.jsx";

const TEXT = {
  en: {
    title: "Loan Workbench",
    selectLoan: "Select loan scenario",
    empty: "No loan scenarios are available.",
    annualPayment: "Annual Payment",
    monthlyPayment: "Monthly Payment",
    payoffDate: "Payoff Date",
    lifeLength: "Life Length",
    yearsLong: "yrs",
    yearSuffix: "y",
    locale: "en-US",
    purchaseCard: "Purchase & Categorization",
    purchase: "Purchase",
    use: "Use",
    assetCategory: "Asset category",
    principal: "Principal",
    rateTerm: "Rate / term",
    spendingCard: "Tomorrow's Spending",
    monthlyIncome: "Monthly income",
    monthlyPaymentField: "Monthly payment",
    disposable: "Disposable after",
    burden: "Burden of income",
    comfortCard: "Comfortability Threshold",
    comfortMeter: "Payment comfort ratio",
    comfortTitle: (pct, band) => `${pct}% of income, ${band}`,
    comfortLegend: "≤28% comfortable · ≤36% stretched · >36% overextended",
    risk: "Calculated Risk",
  },
  sv: {
    title: "Låneverkstad",
    selectLoan: "Välj lånescenario",
    empty: "Inga lånescenarier är tillgängliga.",
    annualPayment: "Årlig betalning",
    monthlyPayment: "Månadsbetalning",
    payoffDate: "Slutdatum",
    lifeLength: "Löptid",
    yearsLong: "år",
    yearSuffix: " år",
    locale: "sv-SE",
    purchaseCard: "Köp och kategorisering",
    purchase: "Köp",
    use: "Användning",
    assetCategory: "Tillgångskategori",
    principal: "Lånebelopp",
    rateTerm: "Ränta / löptid",
    spendingCard: "Morgondagens utgifter",
    monthlyIncome: "Månadsinkomst",
    monthlyPaymentField: "Månadsbetalning",
    disposable: "Disponibelt efter lån",
    burden: "Andel av inkomsten",
    comfortCard: "Bekvämlighetsgräns",
    comfortMeter: "Betalningens andel av inkomsten",
    comfortTitle: (pct, band) => `${pct} % av inkomsten, ${band}`,
    comfortLegend: "≤28 % bekvämt · ≤36 % ansträngt · >36 % överbelånat",
    risk: "Beräknad risk",
  },
};

// Stat tile. Rendered as a term/description pair, so it must sit inside a <dl>.
function Stat({ label, value, tone = "in" }) {
  return (
    <div className="lw__stat">
      <dt className="lw__label">{label}</dt>
      <dd className={`lw__value lw__value--${tone}`}>{value}</dd>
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
  const text = TEXT[language] ?? TEXT.en;
  const titleId = useId();

  const [internalLoan, setInternalLoan] = useState(
    () => LOAN_PRESETS[0] ?? null,
  );

  const loan = loanProp ?? internalLoan;

  const setLoan = (next) => {
    setInternalLoan(next);
    onLoanChange?.(next);
  };

  if (!loan) {
    return (
      <section className="lw" aria-label={text.title}>
        <div className="lw__card">
          <p className="lw__note">{text.empty}</p>
        </div>
      </section>
    );
  }

  // Moved below the guard so loanText() never receives null.
  const copy = loanText(loan, language);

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
  // Was hardcoded to "sv-SE" for both languages.
  const payoffDate = payoff.toLocaleDateString(text.locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const comfortPercent = Number.isFinite(comfort.ratio)
    ? Math.max(0, Math.min(comfort.ratio * 100, 50))
    : 0;

  const riskWidth = Number.isFinite(risk)
    ? Math.max(0, Math.min(risk * 100, 100))
    : 0;

  return (
    <section className="lw" aria-labelledby={titleId}>
      <header className="lw__bar">
        <span className="lw__pipe" aria-hidden="true" />
        <h2 id={titleId} className="lw__title">
          {text.title}
        </h2>

        <div
          className="lw__scenarios"
          role="group"
          aria-label={text.selectLoan}
        >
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
      </header>

      <dl className="lw__stats">
        <Stat
          label={text.annualPayment}
          value={fmtCurrency(annual, 0)}
          tone="out"
        />
        <Stat
          label={text.monthlyPayment}
          value={fmtCurrency(monthly, 0)}
          tone="out"
        />
        <Stat label={text.payoffDate} value={payoffDate} tone="in" />
        <Stat
          label={text.lifeLength}
          value={`${loan.years} ${text.yearsLong}`}
          tone="in"
        />
      </dl>

      <div className="lw__grid">
        <section className="lw__card">
          <h3 className="lw__card-title">{text.purchaseCard}</h3>
          <dl className="lw__list">
            <Field label={text.purchase} value={copy.purchase} />
            <Field label={text.use} value={copy.use} />
            <Field
              label={text.assetCategory}
              value={copy.assetCategory}
              tone="in"
            />
            <Field
              label={text.principal}
              value={fmtCurrency(loan.principal, 0)}
              tone="in"
            />
            <Field
              label={text.rateTerm}
              value={`${fmtPct(loan.annualRate, 3)} · ${loan.years}${text.yearSuffix}`}
              tone="out"
            />
          </dl>
        </section>

        <section className="lw__card">
          <h3 className="lw__card-title">{text.spendingCard}</h3>
          <dl className="lw__list">
            <Field
              label={text.monthlyIncome}
              value={fmtCurrency(monthlyIncome, 0)}
              tone="in"
            />
            <Field
              label={text.monthlyPaymentField}
              value={fmtCurrency(monthly, 0)}
              tone="out"
            />
            <Field
              label={text.disposable}
              value={fmtCurrency(disposableAfter, 0)}
              tone={disposableAfter >= 0 ? "in" : "out"}
            />
            <Field
              label={text.burden}
              value={fmtPct(incomeBurden, 3)}
              tone="out"
            />
          </dl>
        </section>

        <section className="lw__card">
          <h3 className="lw__card-title">{text.comfortCard}</h3>
          <div className={`lw__big lw__value--${bandTone}`}>
            {comfort.band} · {fmtPct(comfort.ratio, 3)}
          </div>

          <Meter
            className="lw__meter"
            aria-label={text.comfortMeter}
            value={comfortPercent}
            min={0}
            max={50}
            low={28}
            high={36}
            optimum={0}
            title={text.comfortTitle(comfortPercent.toFixed(1), comfort.band)}
          />

          <p className="lw__note">{text.comfortLegend}</p>

          <div className="lw__risk">
            <div className="lw__label">{text.risk}</div>
            <div className="lw__risk-row">
              <Meter
                className="lw__meter lw__meter--grow"
                aria-label={text.risk}
                value={riskWidth}
                min={0}
                max={100}
                low={33}
                high={66}
                optimum={0}
              />
              <span className="lw__value lw__value--out">
                {fmtPct(risk, 1)}
              </span>
            </div>
            <p className="lw__note">{copy.riskNote}</p>
          </div>
        </section>
      </div>

      <LoanAmortizationChart loan={loan} language={language} />
    </section>
  );
}
