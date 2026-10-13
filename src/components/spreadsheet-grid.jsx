import { useId, useState } from "react";
import { toast } from "sonner";
import {
  afterTaxRate,
  aprFromEAR,
  calculateNpv,
  earFromAPR,
  fmtCurrency,
  fmtPct,
  toFiniteNumber,
} from "../lib/finance.js";
import { ScrollArea } from "./ui/scroll-area.jsx";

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
      className={`spreadsheet-grid ${showGrid ? "spreadsheet-grid--grid" : ""} ${
        viewDensity === "compact" ? "spreadsheet-grid--compact" : ""
      }`}
    >
      <header className="spreadsheet-grid__header">
        <div className="spreadsheet-grid__heading">
          <span className="spreadsheet-grid__pipe" aria-hidden="true" />
          <h2 id={titleId} className="spreadsheet-grid__title">
            {text.title}
          </h2>
        </div>

        <div className="spreadsheet-grid__actions">
          {showJSON && (
            <button
              type="button"
              className="spreadsheet-grid__button"
              onClick={copyJson}
            >
              {text.copyJson}
            </button>
          )}
          <button
            type="button"
            aria-expanded={showJSON}
            onClick={() => setShowJSON((visible) => !visible)}
            className={`spreadsheet-grid__button ${showJSON ? "spreadsheet-grid__button--open" : ""}`}
          >
            {showJSON ? text.hideJson : text.showJson}
          </button>
        </div>
      </header>

      <dl className="spreadsheet-grid__stats">
        {stats.map((stat) => (
          <div key={stat.label} className="spreadsheet-grid__stat">
            <dt className="spreadsheet-grid__stat-label">{stat.label}</dt>
            <dd
              className={`spreadsheet-grid__value spreadsheet-grid__value--${stat.tone}`}
            >
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <ScrollArea horizontal className="spreadsheet-grid__scroll">
        <table
          className="spreadsheet-grid__table"
          data-layout="auto"
          data-collapse="collapse"
        >
          <caption className="sr-only">{text.caption}</caption>
          <thead>
            <tr>
              <th scope="col">t</th>
              <th scope="col">{text.colLabel}</th>
              <th scope="col" className="spreadsheet-grid__num">
                {text.colCashFlow}
              </th>
              <th scope="col" className="spreadsheet-grid__num">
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
                      className="spreadsheet-grid__input spreadsheet-grid__input--year"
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
                      className="spreadsheet-grid__input spreadsheet-grid__input--label"
                    />
                  </td>

                  <td className="spreadsheet-grid__num">
                    <label className="sr-only" htmlFor={`${rowId}-amount`}>
                      {text.amount(index + 1)}
                    </label>
                    <NumberCell
                      id={`${rowId}-amount`}
                      step="any"
                      value={cashflow.amount ?? 0}
                      onChange={(next) => updateCell(index, "amount", next)}
                      className={`spreadsheet-grid__input spreadsheet-grid__input--amount ${
                        amount < 0
                          ? "spreadsheet-grid__value--out"
                          : "spreadsheet-grid__value--in"
                      }`}
                    />
                  </td>

                  <td className="spreadsheet-grid__num spreadsheet-grid__pv">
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
          className="spreadsheet-grid__json"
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
