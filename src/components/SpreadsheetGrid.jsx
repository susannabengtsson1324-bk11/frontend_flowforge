import { useState } from "react";
import { fmtCurrency, fmtPct } from "../lib/finance.js";
import { ScrollArea } from "./UI/scrollarea.jsx";

const toFiniteNumber = (value, fallback = 0) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

function getCompoundingPeriods(marketRates) {
  const periods = Number(marketRates?.compoundingPerYear);

  return Number.isFinite(periods) && periods > 0 ? periods : 1;
}

function earFromAPR(apr, periods) {
  const rate = toFiniteNumber(apr);
  return (1 + rate / periods) ** periods - 1;
}

function aprFromEAR(ear, periods) {
  const rate = toFiniteNumber(ear);

  if (rate <= -1) return NaN;

  return periods * ((1 + rate) ** (1 / periods) - 1);
}

function afterTaxRate(rate, taxRate) {
  return toFiniteNumber(rate) * (1 - toFiniteNumber(taxRate));
}

function calculateNpv(rate, cashflows) {
  const discountRate = toFiniteNumber(rate);

  if (discountRate <= -1) return NaN;

  return cashflows.reduce((total, cashflow) => {
    const time = Math.max(0, toFiniteNumber(cashflow.t));
    const amount = toFiniteNumber(cashflow.amount);

    return total + amount / (1 + discountRate) ** time;
  }, 0);
}

export default function SpreadsheetGrid({
  cashflows = [],
  setCashflows,
  params = {},
  marketRates = {},
  showGrid = false,
  viewDensity = "comfortable",
}) {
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

  const stats = [
    { label: "EAR", value: fmtPct(ear, 4), tone: "in" },
    { label: "APR", value: fmtPct(apr, 4), tone: "neutral" },
    { label: "After-Tax r", value: fmtPct(afterTax, 4), tone: "out" },
    {
      label: "NPV",
      value: fmtCurrency(npvValue, 0),
      tone: Number.isFinite(npvValue) && npvValue >= 0 ? "in" : "out",
    },
  ];

  return (
    <section
      className={`sg ${showGrid ? "sg--grid" : ""} ${
        viewDensity === "compact" ? "sg--compact" : ""
      }`}
    >
      <header className="sg__header">
        <div className="sg__heading">
          <span className="sg__pipe" />
          <h2 className="sg__title">Spreadsheet &amp; After-Tax Engine</h2>
        </div>

        <button
          type="button"
          aria-expanded={showJSON}
          onClick={() => setShowJSON((visible) => !visible)}
          className={`sg__button ${showJSON ? "sg__button--open" : ""}`}
        >
          {showJSON ? "HIDE JSON" : "SHOW JSON"}
        </button>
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
        <table className="sg__table">
          <caption className="sr-only">
            Editable cash flows and their present values
          </caption>
          <thead>
            <tr>
              <th scope="col">t</th>
              <th scope="col">Label</th>
              <th scope="col" className="sg__num">
                Cash Flow
              </th>
              <th scope="col" className="sg__num">
                PV @ r
              </th>
            </tr>
          </thead>

          <tbody>
            {cashflows.map((cashflow, index) => {
              const time = Math.max(0, toFiniteNumber(cashflow.t));
              const amount = toFiniteNumber(cashflow.amount);
              const presentValue =
                rate > -1 ? amount / (1 + rate) ** time : NaN;

              return (
                <tr key={cashflow.id ?? index}>
                  <td>
                    <label
                      className="sr-only"
                      htmlFor={`cashflow-time-${index}`}
                    >
                      Year for cash flow {index + 1}
                    </label>
                    <input
                      id={`cashflow-time-${index}`}
                      type="number"
                      min="0"
                      step="0.5"
                      value={cashflow.t ?? 0}
                      onChange={(event) =>
                        updateCell(
                          index,
                          "t",
                          toFiniteNumber(event.target.value),
                        )
                      }
                      className="sg__input sg__input--year"
                    />
                  </td>

                  <td>
                    <label
                      className="sr-only"
                      htmlFor={`cashflow-label-${index}`}
                    >
                      Label for cash flow {index + 1}
                    </label>
                    <input
                      id={`cashflow-label-${index}`}
                      type="text"
                      value={cashflow.label ?? ""}
                      onChange={(event) =>
                        updateCell(index, "label", event.target.value)
                      }
                      placeholder={`Cash flow ${index + 1}`}
                      className="sg__input sg__input--label"
                    />
                  </td>

                  <td className="sg__num">
                    <label
                      className="sr-only"
                      htmlFor={`cashflow-amount-${index}`}
                    >
                      Amount for cash flow {index + 1}
                    </label>
                    <input
                      id={`cashflow-amount-${index}`}
                      type="number"
                      step="any"
                      value={cashflow.amount ?? 0}
                      onChange={(event) =>
                        updateCell(
                          index,
                          "amount",
                          toFiniteNumber(event.target.value),
                        )
                      }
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

      {showJSON && (
        <pre className="sg__json">{JSON.stringify(payload, null, 2)}</pre>
      )}
    </section>
  );
}
