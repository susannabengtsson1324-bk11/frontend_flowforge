import { useMemo, useRef, useState } from "react";
import { loanSchedule, fmtCurrency, fmtPct } from "../lib/finance.js";

const GRID_STEPS = [1, 0.75, 0.5, 0.25, 0];

// Visualization timeline of the loan from user (equity) vs bank (interest) perspective.
export default function LoanAmortizationChart({ loan }) {
  const [hoveredYear, setHoveredYear] = useState(null);
  const [pinnedYear, setPinnedYear] = useState(null);
  const [focusYear, setFocusYear] = useState(1);
  const barsRef = useRef(null);

  const frequency = Math.max(1, Math.round(Number(loan.frequency) || 12));
  const years = Math.max(0, Math.floor(Number(loan.years) || 0));

  const yearly = useMemo(() => {
    const { rows } = loanSchedule(
      loan.principal,
      loan.annualRate,
      years,
      frequency,
    );

    let balance = loan.principal;
    const out = [];

    for (let y = 1; y <= years; y++) {
      const slice = rows.slice((y - 1) * frequency, y * frequency);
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
  }, [loan.principal, loan.annualRate, years, frequency]);

  const maxPay = Math.max(...yearly.map((d) => d.payment), 1);

  const activeYear = hoveredYear ?? pinnedYear;
  const active = yearly.find((d) => d.y === activeYear) ?? null;

  if (!yearly.length) {
    return (
      <div className="lac">
        <p className="lac__empty">No amortization data available.</p>
      </div>
    );
  }

  // Horizontal datatip position as % of the bar area, clamped to the edges.
  const tipCenter = active ? ((active.y - 0.5) / yearly.length) * 100 : 0;
  const tipLeft = Math.min(Math.max(tipCenter, 18), 82);

  const labelStep = yearly.length > 12 ? 5 : 1;
  const showYearLabel = (y) =>
    y === 1 || y === yearly.length || y % labelStep === 0;

  const tabStop = yearly.some((d) => d.y === focusYear) ? focusYear : 1;

  const moveFocus = (year) => {
    const next = Math.min(Math.max(year, 1), yearly.length);
    setFocusYear(next);
    barsRef.current?.querySelector(`[data-year="${next}"]`)?.focus();
  };

  const handleBarKeyDown = (event, d, isPinned) => {
    const targets = {
      ArrowRight: d.y + 1,
      ArrowLeft: d.y - 1,
      Home: 1,
      End: yearly.length,
    };

    if (event.key in targets) {
      event.preventDefault();
      moveFocus(targets[event.key]);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setPinnedYear(isPinned ? null : d.y);
    }
  };

  return (
    <div
      id="loan-chart"
      className="lac"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setPinnedYear(null);
          setHoveredYear(null);
        }
      }}
    >
      <div className="lac__header">
        <div className="lac__heading">
          <span className="lac__pipe" aria-hidden="true" />
          <h3 className="lac__title">Loan Timeline · You vs Bank</h3>
        </div>

        <div className="lac__legend">
          <span className="lac__legend-item">
            <span className="lac__swatch lac__swatch--principal" />
            You — equity (principal)
          </span>
          <span className="lac__legend-item">
            <span className="lac__swatch lac__swatch--interest" />
            Bank — interest income
          </span>
        </div>
      </div>

      <div className="lac__plot">
        {active && (
          <div
            role="status"
            aria-live="polite"
            className="lac__tip"
            style={{ left: `${tipLeft}%` }}
          >
            <div className="lac__tip-title">Year {active.y}</div>
            <div className="lac__tip-row">
              <span>Payment</span>
              <span>{fmtCurrency(active.payment, 0)}</span>
            </div>
            <div className="lac__tip-row lac__tip-row--principal">
              <span>Principal</span>
              <span>{fmtCurrency(active.principal, 0)}</span>
            </div>
            <div className="lac__tip-row lac__tip-row--interest">
              <span>Interest</span>
              <span>{fmtCurrency(active.interest, 0)}</span>
            </div>
            <div className="lac__tip-row lac__tip-row--strong">
              <span>Balance left</span>
              <span>{fmtCurrency(active.balance, 0)}</span>
            </div>
            <div className="lac__tip-row">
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

        <div className="lac__body">
          <div className="lac__axis" aria-hidden="true">
            {GRID_STEPS.map((step) => (
              <span key={step}>{fmtCurrency(maxPay * step, 0)}</span>
            ))}
          </div>

          <div className="lac__chart">
            <div className="lac__grid" aria-hidden="true">
              {GRID_STEPS.map((step) => (
                <div key={step} className="lac__gridline" />
              ))}
            </div>

            <div
              ref={barsRef}
              className="lac__bars"
              role="group"
              aria-label="Yearly loan amortization bar chart. Use arrow keys to move between years, Enter to pin one."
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
                    data-year={d.y}
                    tabIndex={d.y === tabStop ? 0 : -1}
                    aria-label={label}
                    aria-pressed={isPinned}
                    className={`lac__bar${isActive ? " is-active" : ""}`}
                    onMouseEnter={() => setHoveredYear(d.y)}
                    onMouseLeave={() => setHoveredYear(null)}
                    onFocus={() => {
                      setHoveredYear(d.y);
                      setFocusYear(d.y);
                    }}
                    onBlur={() => setHoveredYear(null)}
                    onClick={() => setPinnedYear(isPinned ? null : d.y)}
                    onKeyDown={(event) => handleBarKeyDown(event, d, isPinned)}
                  >
                    <div className="lac__stack">
                      <div
                        className="lac__segment lac__segment--interest"
                        style={{
                          height: `${interestH}%`,
                          minHeight: d.interest > 0 ? "2px" : 0,
                        }}
                      />
                      <div
                        className="lac__segment lac__segment--principal"
                        style={{
                          height: `${principalH}%`,
                          minHeight: d.principal > 0 ? "2px" : 0,
                        }}
                      />
                    </div>
                    <span className="lac__year">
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
