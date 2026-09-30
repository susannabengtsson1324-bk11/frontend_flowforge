import { useState } from "react";
import { fmtCurrency, fmtPct } from "../lib/finance.js";

const toFiniteNumber = (value, fallback = 0) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
};

function getCompoundingPeriods(marketRates) {
  const periods = Number(marketRates?.compoundingPerYear);

  return Number.isFinite(periods) && periods > 0
    ? periods
    : 1;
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
        currentIndex === index
          ? { ...cashflow, [field]: value }
          : cashflow,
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
    { label: "EAR", value: fmtPct(ear, 4), color: "text-secondary" },
    { label: "APR", value: fmtPct(apr, 4), color: "text-foreground" },
    {
      label: "After-tax rate",
      value: fmtPct(afterTax, 4),
      color: "text-destructive",
    },
    {
      label: "NPV",
      value: fmtCurrency(npvValue, 0),
      color: Number.isFinite(npvValue)
        ? npvValue >= 0
          ? "text-success"
          : "text-destructive"
        : "text-muted-foreground",
    },
  ];

  return (
    <section className="flex flex-col rounded-xl border border-border glass shadow-soft">
      <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-3 w-1 rounded-full gradient-bar" />
          <h2 className="text-mono text-[11px] uppercase tracking-wider text-foreground">
            Spreadsheet &amp; After-Tax Engine
          </h2>
        </div>

        <button
          type="button"
          aria-expanded={showJSON}
          onClick={() => setShowJSON((visible) => !visible)}
          className="rounded-lg border border-border px-2.5 py-1 text-mono text-[10px] text-muted-foreground transition-colors hover:border-secondary/40 hover:text-secondary"
        >
          {showJSON ? "Hide JSON" : "Show JSON"}
        </button>
      </header>

      <dl className="grid grid-cols-2 border-b border-border sm:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="border-r border-border px-3 py-2 last:border-r-0"
          >
            <dt className="text-mono text-[9px] uppercase text-muted-foreground">
              {stat.label}
            </dt>
            <dd className={`font-mono-data text-sm ${stat.color}`}>
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="scrollbar-thin overflow-x-auto">
        <table className="w-full text-left text-mono-data text-[11px]">
          <caption className="sr-only">
            Editable cash flows and their present values
          </caption>
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th scope="col" className="px-3 py-2 text-[9px] font-normal uppercase">
                Year
              </th>
              <th scope="col" className="px-3 py-2 text-[9px] font-normal uppercase">
                Label
              </th>
              <th
                scope="col"
                className="px-3 py-2 text-right text-[9px] font-normal uppercase"
              >
                Cash flow
              </th>
              <th
                scope="col"
                className="px-3 py-2 text-right text-[9px] font-normal uppercase"
              >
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
                <tr
                  key={cashflow.id ?? index}
                  className="border-b border-border/50 hover:bg-surface-raised/40"
                >
                  <td className="px-3 py-1.5">
                    <label className="sr-only" htmlFor={`cashflow-time-${index}`}>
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
                      className="w-16 rounded px-1 text-muted-foreground outline-none focus:text-primary"
                    />
                  </td>

                  <td className="px-3 py-1.5">
                    <label className="sr-only" htmlFor={`cashflow-label-${index}`}>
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
                      className="w-full min-w-28 rounded px-1 text-muted-foreground outline-none focus:text-foreground"
                    />
                  </td>

                  <td className="px-3 py-1.5 text-right">
                    <label className="sr-only" htmlFor={`cashflow-amount-${index}`}>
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
                      className="w-28 rounded px-1 text-right outline-none focus:text-primary"
                      style={{
                        color:
                          amount < 0
                            ? "hsl(var(--destructive))"
                            : "hsl(var(--success))",
                      }}
                    />
                  </td>

                  <td className="px-3 py-1.5 text-right text-foreground">
                    {fmtCurrency(presentValue, 0)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showJSON && (
        <pre className="scrollbar-thin max-h-48 overflow-auto border-t border-border px-3 py-3 text-mono-data text-[10px] text-muted-foreground">
          {JSON.stringify(payload, null, 2)}
        </pre>
      )}
    </section>
  );
}