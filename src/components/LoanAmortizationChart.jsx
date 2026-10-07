import { useMemo, useState } from "react";
import { loanSchedule, fmtCurrency, fmtPct } from "../lib/finance.js";

const GRID_STEPS = [1, 0.75, 0.5, 0.25, 0];

// Visualization timeline of the loan from user (equity) vs bank (interest) perspective.
export default function LoanAmortizationChart({ loan }) {
  const [hoveredYear, setHoveredYear] = useState(null);
  const [pinnedYear, setPinnedYear] = useState(null);

  const yearly = useMemo(() => {
    const { rows } = loanSchedule(
      loan.principal,
      loan.annualRate,
      loan.years,
      loan.frequency,
    );

    let balance = loan.principal;
    const out = [];

    for (let y = 1; y <= loan.years; y++) {
      const slice = rows.slice((y - 1) * loan.frequency, y * loan.frequency);
      const principal = slice.reduce((s, r) => s + r.principal, 0);
      const interest = slice.reduce((s, r) => s + r.interest, 0);

      balance = Math.max(balance - principal, 0);

      out.push({
        y,
        principal,
        interest,
        payment: principal + interest,
        balance,
      });
    }

    return out;
  }, [loan]);

  const maxPay = Math.max(...yearly.map((d) => d.payment), 1);

  const activeYear = hoveredYear ?? pinnedYear;
  const active = yearly.find((d) => d.y === activeYear) ?? null;

  if (!yearly.length) {
    return (
      <div className="rounded-xl border border-border glass p-4">
        <p className="text-sm text-muted-foreground">
          No amortization data available.
        </p>
      </div>
    );
  }

  // Horizontal datatip position as % of the bar area, clamped to the edges.
  const tipCenter = active ? ((active.y - 0.5) / yearly.length) * 100 : 0;
  const tipLeft = Math.min(Math.max(tipCenter, 18), 82);

  const labelStep = yearly.length > 12 ? 5 : 1;
  const showYearLabel = (y) =>
    y === 1 || y === yearly.length || y % labelStep === 0;

  return (
    <div
      className="min-w-0 rounded-xl border border-border glass shadow-soft"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setPinnedYear(null);
          setHoveredYear(null);
        }
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-3 w-1 rounded-full gradient-bar" />
          <h3 className="text-mono text-[11px] uppercase tracking-wider text-foreground">
            Loan Timeline · You vs Bank
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-mono text-[10px]">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-success" /> You — equity
            (principal)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-primary" /> Bank — interest
            income
          </span>
        </div>
      </div>

      <div className="relative">
        {active && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute top-2 z-10 w-48 -translate-x-1/2 rounded-md border border-border px-3 py-2 text-mono text-[10px] shadow-soft"
            style={{
              left: `${tipLeft}%`,
              backgroundColor: "rgba(5, 5, 5, 0.96)",
            }}
          >
            <div className="mb-1 text-[11px] font-semibold text-foreground">
              Year {active.y}
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Payment</span>
              <span>{fmtCurrency(active.payment, 0)}</span>
            </div>
            <div className="flex justify-between text-success">
              <span>Principal</span>
              <span>{fmtCurrency(active.principal, 0)}</span>
            </div>
            <div className="flex justify-between text-primary">
              <span>Interest</span>
              <span>{fmtCurrency(active.interest, 0)}</span>
            </div>
            <div className="flex justify-between text-foreground">
              <span>Balance left</span>
              <span>{fmtCurrency(active.balance, 0)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Interest share</span>
              <span>
                {fmtPct(
                  active.payment > 0 ? active.interest / active.payment : 0,
                  1,
                )}
              </span>
            </div>
          </div>
        )}

        <div className="flex gap-2 px-4 py-4">
          {/* Y-axis labels */}
          <div
            className="flex h-44 shrink-0 flex-col justify-between pb-[18px] text-right text-mono text-[8px] text-muted-foreground"
            aria-hidden="true"
          >
            {GRID_STEPS.map((step) => (
              <span key={step}>{fmtCurrency(maxPay * step, 0)}</span>
            ))}
          </div>

          <div className="relative min-w-0 flex-1">
            {/* Gridlines */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 flex h-44 flex-col justify-between pb-[18px]"
              aria-hidden="true"
            >
              {GRID_STEPS.map((step) => (
                <div key={step} className="h-px w-full bg-border/60" />
              ))}
            </div>

            <div
              className="scrollbar-thin relative flex h-44 items-stretch gap-[3px] overflow-x-auto"
              role="group"
              aria-label="Yearly loan amortization bar chart. Focus a year for details."
            >
              {yearly.map((d) => {
                const totalH = (d.payment / maxPay) * 100;
                const principalH =
                  d.payment > 0 ? (d.principal / d.payment) * totalH : 0;
                const interestH = totalH - principalH;
                const isPinned = pinnedYear === d.y;
                const isActive = activeYear === d.y;

                const label = `Year ${d.y}: payment ${fmtCurrency(d.payment, 0)}, principal ${fmtCurrency(d.principal, 0)}, interest ${fmtCurrency(d.interest, 0)}, balance left ${fmtCurrency(d.balance, 0)}`;

                return (
                  <div
                    key={d.y}
                    role="button"
                    tabIndex={0}
                    aria-label={label}
                    aria-pressed={isPinned}
                    className={`group flex h-full min-w-[18px] flex-1 cursor-pointer flex-col rounded-sm outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                      isActive ? "bg-foreground/5" : ""
                    }`}
                    onMouseEnter={() => setHoveredYear(d.y)}
                    onMouseLeave={() => setHoveredYear(null)}
                    onFocus={() => setHoveredYear(d.y)}
                    onBlur={() => setHoveredYear(null)}
                    onClick={() => setPinnedYear(isPinned ? null : d.y)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setPinnedYear(isPinned ? null : d.y);
                      }
                    }}
                  >
                    <div className="flex w-full flex-1 flex-col justify-end">
                      <div
                        className={`w-full rounded-t-sm transition-colors group-hover:bg-primary ${
                          isActive ? "bg-primary" : "bg-primary/70"
                        }`}
                        style={{
                          height: `${interestH}%`,
                          minHeight: d.interest > 0 ? "2px" : 0,
                        }}
                        title={`Y${d.y} interest ${fmtCurrency(d.interest, 0)} · balance left ${fmtCurrency(d.balance, 0)}`}
                      />
                      <div
                        className={`w-full transition-colors group-hover:bg-success ${
                          isActive ? "bg-success" : "bg-success/70"
                        }`}
                        style={{
                          height: `${principalH}%`,
                          minHeight: d.principal > 0 ? "2px" : 0,
                        }}
                        title={`Y${d.y} principal ${fmtCurrency(d.principal, 0)} · balance left ${fmtCurrency(d.balance, 0)}`}
                      />
                    </div>
                    <span
                      className={`mt-1 h-3 text-center text-mono text-[8px] ${
                        isActive ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {showYearLabel(d.y) || isActive ? d.y : ""}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
