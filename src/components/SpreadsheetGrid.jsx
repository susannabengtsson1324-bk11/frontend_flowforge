import { useId, useState } from "react";
import { toast } from "sonner";
import {
  afterTaxRate,
  aprFromEAR,
  calculateNpv,
  earFromAPR,
  fmtCurrency,
  fmtPct,
} from "../lib/finance.js";
import { ScrollArea } from "./UI/scrollarea.jsx";

// The buttons are shown in capitals by CSS (text-transform), so the texts
// here are written normally.
const TEXT = {
  en: {
    title: "Spreadsheet & After-Tax Engine",
    copyJson: "Copy JSON",
    showJson: "Show JSON",
    hideJson: "Hide JSON",
    copied: "JSON copied.",
    copyFailed: "Couldn't copy to the clipboard.",
    afterTax: "After-Tax r",
    caption: "Editable cash flows and their present values",
    colLabel: "Label",
    colCashFlow: "Cash Flow",
    colPv: "PV @ r",
    year: (n) => `Year for cash flow ${n}`,
    label: (n) => `Label for cash flow ${n}`,
    amount: (n) => `Amount for cash flow ${n}`,
    placeholder: (n) => `Cash flow ${n}`,
    jsonRegion: "Scenario data as JSON",
  },
  sv: {
    title: "Kalkylblad och efterskattmotor",
    copyJson: "Kopiera JSON",
    showJson: "Visa JSON",
    hideJson: "Dölj JSON",
    copied: "JSON kopierad.",
    copyFailed: "Det gick inte att kopiera till urklipp.",
    afterTax: "Ränta efter skatt (r)",
    caption: "Redigerbara kassaflöden och deras nuvärden",
    colLabel: "Etikett",
    colCashFlow: "Kassaflöde",
    colPv: "Nuvärde @ r",
    year: (n) => `År för kassaflöde ${n}`,
    label: (n) => `Etikett för kassaflöde ${n}`,
    amount: (n) => `Belopp för kassaflöde ${n}`,
    placeholder: (n) => `Kassaflöde ${n}`,
    jsonRegion: "Scenariodata som JSON",
  },
};

const toFiniteNumber = (value, fallback = 0) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

function getCompoundingPeriods(marketRates) {
  const periods = Number(marketRates?.compoundingPerYear);

  return Number.isFinite(periods) && periods > 0 ? periods : 1;
}

// Keeps the raw text while typing so "-", "2." or an empty box isn't rewritten.
function NumberCell({ id, value, onChange, min, step, className }) {
  const [draft, setDraft] = useState(null);

  return (
    <input
      id={id}
      type="number"
      inputMode="decimal"
      min={min}
      step={step}
      value={draft ?? value}
      onChange={(event) => {
        const raw = event.target.value;
        setDraft(raw);
        if (raw !== "" && Number.isFinite(Number(raw))) onChange(Number(raw));
      }}
      onBlur={() => {
        if (draft === "") onChange(0);
        setDraft(null);
      }}
      className={className}
    />
  );
}

export default function SpreadsheetGrid({
  cashflows = [],
  setCashflows,
  params = {},
  marketRates = {},
  showGrid = false,
  viewDensity = "comfortable",
  language = "en",
}) {
  const text = TEXT[language] ?? TEXT.en;
  const titleId = useId();
  // Prefix for the input ids, so they stay unique if the grid is used twice.
  const idPrefix = useId();
  const [showJSON, setShowJSON] = useState(false);

  const rate = toFiniteNumber(params.discountRate);
  const taxRate = toFiniteNumber(params.taxRate);
  const periods = getCompoundingPeriods(marketRates);
  const ear = earFromAPR(marketRates.apr, periods);
  const apr = aprFromEAR(rate, periods);
  const afterTax = afterTaxRate(rate, taxRate);
  const npvValue = calculateNpv(rate, cashflows);

  const updateCell = (index, field, value) => {
    setCashflows((current) =>
      current.map((cashflow, currentIndex) =>
        currentIndex === index ? { ...cashflow, [field]: value } : cashflow,
      ),
    );
  };

  const payload = {
    scenario: "active",
    params,
    marketRates,
    derived: {
      ear,
      apr,
      afterTaxRate: afterTax,
      npv: npvValue,
    },
    cashflows,
  };

  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      toast.success(text.copied);
    } catch {
      toast.error(text.copyFailed);
    }
  };

  const stats = [
    { label: "EAR", value: fmtPct(ear, 4), tone: "in" },
    { label: "APR", value: fmtPct(apr, 4), tone: "neutral" },
    { label: text.afterTax, value: fmtPct(afterTax, 4), tone: "out" },
    {
      label: language === "sv" ? "Nettonuvärde" : "NPV",
      value: fmtCurrency(npvValue, 0),
      tone: Number.isFinite(npvValue) && npvValue >= 0 ? "in" : "out",
    },
  ];

  return (
    <section
      aria-labelledby={titleId}
      className={`sg ${showGrid ? "sg--grid" : ""} ${
        viewDensity === "compact" ? "sg--compact" : ""
      }`}
    >
      <header className="sg__header">
        <div className="sg__heading">
          <span className="sg__pipe" aria-hidden="true" />
          <h2 id={titleId} className="sg__title">
            {text.title}
          </h2>
        </div>

        <div className="sg__actions">
          {showJSON && (
            <button type="button" className="sg__button" onClick={copyJson}>
              {text.copyJson}
            </button>
          )}
          <button
            type="button"
            aria-expanded={showJSON}
            onClick={() => setShowJSON((visible) => !visible)}
            className={`sg__button ${showJSON ? "sg__button--open" : ""}`}
          >
            {showJSON ? text.hideJson : text.showJson}
          </button>
        </div>
      </header>

      <dl className="sg__stats">
        {stats.map((stat) => (
          <div key={stat.label} className="sg__stat">
            <dt className="sg__stat-label">{stat.label}</dt>
            <dd className={`sg__value sg__value--${stat.tone}`}>
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <ScrollArea horizontal className="sg__scroll">
        <table
          className="sg__table"
          data-layout="auto"
          data-collapse="collapse"
        >
          <caption className="sr-only">{text.caption}</caption>
          <thead>
            <tr>
              <th scope="col">t</th>
              <th scope="col">{text.colLabel}</th>
              <th scope="col" className="sg__num">
                {text.colCashFlow}
              </th>
              <th scope="col" className="sg__num">
                {text.colPv}
              </th>
            </tr>
          </thead>

          <tbody>
            {cashflows.map((cashflow, index) => {
              const time = Math.max(0, toFiniteNumber(cashflow.t));
              const amount = toFiniteNumber(cashflow.amount);
              const presentValue =
                rate > -1 ? amount / (1 + rate) ** time : NaN;
              const rowId = `${idPrefix}-${index}`;

              return (
                <tr key={cashflow.id ?? index}>
                  <td>
                    <label className="sr-only" htmlFor={`${rowId}-time`}>
                      {text.year(index + 1)}
                    </label>
                    <NumberCell
                      id={`${rowId}-time`}
                      min="0"
                      step="0.5"
                      value={cashflow.t ?? 0}
                      onChange={(next) => updateCell(index, "t", next)}
                      className="sg__input sg__input--year"
                    />
                  </td>

                  <td>
                    <label className="sr-only" htmlFor={`${rowId}-label`}>
                      {text.label(index + 1)}
                    </label>
                    <input
                      id={`${rowId}-label`}
                      type="text"
                      value={cashflow.label ?? ""}
                      onChange={(event) =>
                        updateCell(index, "label", event.target.value)
                      }
                      placeholder={text.placeholder(index + 1)}
                      className="sg__input sg__input--label"
                    />
                  </td>

                  <td className="sg__num">
                    <label className="sr-only" htmlFor={`${rowId}-amount`}>
                      {text.amount(index + 1)}
                    </label>
                    <NumberCell
                      id={`${rowId}-amount`}
                      step="any"
                      value={cashflow.amount ?? 0}
                      onChange={(next) => updateCell(index, "amount", next)}
                      className={`sg__input sg__input--amount ${
                        amount < 0 ? "sg__value--out" : "sg__value--in"
                      }`}
                    />
                  </td>

                  <td className="sg__num sg__pv">
                    {fmtCurrency(presentValue, 0)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </ScrollArea>

      {/* Scrollable, so it is focusable and named for keyboard users. */}
      {showJSON && (
        <pre
          className="sg__json"
          tabIndex={0}
          role="region"
          aria-label={text.jsonRegion}
        >
          {JSON.stringify(payload, null, 2)}
        </pre>
      )}
    </section>
  );
}
