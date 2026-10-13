import { useId, useMemo, useRef, useState } from "react";
import { loanSchedule, fmtCurrency, fmtPct } from "../lib/finance.js";

const GRID_STEPS = [1, 0.75, 0.5, 0.25, 0];

const TEXT = {
  en: {
    title: "Loan Timeline · You vs Bank",
    legendPrincipal: "You — equity (principal)",
    legendInterest: "Bank — interest income",
    empty: "No amortization data available.",
    year: "Year",
    payment: "Payment",
    principal: "Principal",
    interest: "Interest",
    balance: "Balance left",
    interestShare: "Interest share",
    groupLabel:
      "Yearly loan amortization bar chart. Use arrow keys to move between years, Enter to pin one.",
  },
  sv: {
    title: "Låntidslinje · Du mot banken",
    legendPrincipal: "Du — eget kapital (amortering)",
    legendInterest: "Banken — ränteintäkt",
    empty: "Ingen amorteringsdata tillgänglig.",
    year: "År",
    payment: "Betalning",
    principal: "Amortering",
    interest: "Ränta",
    balance: "Kvarvarande skuld",
    interestShare: "Andel ränta",
    groupLabel:
      "Stapeldiagram över årlig amortering. Använd piltangenterna för att byta år och Enter för att fästa ett år.",
  },
};

// Visualization timeline of the loan from user (equity) vs bank (interest) perspective.
export default function LoanAmortizationChart({ loan, language = "en" }) {
  const text = TEXT[language] ?? TEXT.en;
  const titleId = useId();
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
      <section className="loan-amortization-chart" aria-labelledby={titleId}>
        <h3 id={titleId} className="sr-only">
          {text.title}
        </h3>
        <p className="loan-amortization-chart__empty">{text.empty}</p>
      </section>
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

  // Enter and Space are handled natively by <button> (they fire onClick),
  // so only the arrow/Home/End navigation is needed here.
  const handleBarKeyDown = (event, d) => {
    const targets = {
      ArrowRight: d.y + 1,
      ArrowLeft: d.y - 1,
      Home: 1,
      End: yearly.length,
    };

    if (event.key in targets) {
      event.preventDefault();
      moveFocus(targets[event.key]);
    }
  };

  return (
    <section
      id="loan-chart"
      className="loan-amortization-chart"
      aria-labelledby={titleId}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setPinnedYear(null);
          setHoveredYear(null);
        }
      }}
    >
      <header className="loan-amortization-chart__header">
        <div className="loan-amortization-chart__heading">
          <span className="loan-amortization-chart__pipe" aria-hidden="true" />
          <h3 id={titleId} className="loan-amortization-chart__title">
            {text.title}
          </h3>
        </div>

        <div className="loan-amortization-chart__legend">
          <span className="loan-amortization-chart__legend-item">
            <span
              className="loan-amortization-chart__swatch loan-amortization-chart__swatch--principal"
              aria-hidden="true"
            />
            {text.legendPrincipal}
          </span>
          <span className="loan-amortization-chart__legend-item">
            <span
              className="loan-amortization-chart__swatch loan-amortization-chart__swatch--interest"
              aria-hidden="true"
            />
            {text.legendInterest}
          </span>
        </div>
      </header>

      <div className="loan-amortization-chart__plot">
        {/* Visual tooltip only: every bar already has a full aria-label, so
            this is hidden from screen readers to avoid reading it twice. */}
        {active && (
          <div
            aria-hidden="true"
            className="loan-amortization-chart__tip"
            style={{ left: `${tipLeft}%` }}
          >
            <div className="loan-amortization-chart__tip-title">
              {text.year} {active.y}
            </div>
            <div className="loan-amortization-chart__tip-row">
              <span>{text.payment}</span>
              <span>{fmtCurrency(active.payment, 0)}</span>
            </div>
            <div className="loan-amortization-chart__tip-row loan-amortization-chart__tip-row--principal">
              <span>{text.principal}</span>
              <span>{fmtCurrency(active.principal, 0)}</span>
            </div>
            <div className="loan-amortization-chart__tip-row loan-amortization-chart__tip-row--interest">
              <span>{text.interest}</span>
              <span>{fmtCurrency(active.interest, 0)}</span>
            </div>
            <div className="loan-amortization-chart__tip-row loan-amortization-chart__tip-row--strong">
              <span>{text.balance}</span>
              <span>{fmtCurrency(active.balance, 0)}</span>
            </div>
            <div className="loan-amortization-chart__tip-row">
              <span>{text.interestShare}</span>
              <span>
                {fmtPct(
                  active.payment > 0 ? active.interest / active.payment : 0,
                  1,
                )}
              </span>
            </div>
          </div>
        )}

        <div className="loan-amortization-chart__body">
          <div className="loan-amortization-chart__axis" aria-hidden="true">
            {GRID_STEPS.map((step) => (
              <span key={step}>{fmtCurrency(maxPay * step, 0)}</span>
            ))}
          </div>

          <div className="loan-amortization-chart__chart">
            <div className="loan-amortization-chart__grid" aria-hidden="true">
              {GRID_STEPS.map((step) => (
                <div key={step} className="loan-amortization-chart__gridline" />
              ))}
            </div>

            <div
              ref={barsRef}
              className="loan-amortization-chart__bars"
              role="group"
              aria-label={text.groupLabel}
            >
              {yearly.map((d) => {
                const totalH = (d.payment / maxPay) * 100;
                const principalH =
                  d.payment > 0 ? (d.principal / d.payment) * totalH : 0;
                const interestH = totalH - principalH;
                const isPinned = pinnedYear === d.y;
                const isActive = activeYear === d.y;

                const label = `${text.year} ${d.y}: ${text.payment.toLowerCase()} ${fmtCurrency(d.payment, 0)}, ${text.principal.toLowerCase()} ${fmtCurrency(d.principal, 0)}, ${text.interest.toLowerCase()} ${fmtCurrency(d.interest, 0)}, ${text.balance.toLowerCase()} ${fmtCurrency(d.balance, 0)}`;

                // A real <button> replaces div[role=button]. Its children must
                // be phrasing content, so <span> (display:block in CSS) is used
                // instead of <div>.
                return (
                  <button
                    key={d.y}
                    type="button"
                    data-year={d.y}
                    tabIndex={d.y === tabStop ? 0 : -1}
                    aria-label={label}
                    aria-pressed={isPinned}
                    className={`loan-amortization-chart__bar${isActive ? " is-active" : ""}`}
                    onMouseEnter={() => setHoveredYear(d.y)}
                    onMouseLeave={() => setHoveredYear(null)}
                    onFocus={() => {
                      setHoveredYear(d.y);
                      setFocusYear(d.y);
                    }}
                    onBlur={() => setHoveredYear(null)}
                    onClick={() => setPinnedYear(isPinned ? null : d.y)}
                    onKeyDown={(event) => handleBarKeyDown(event, d)}
                  >
                    <span className="loan-amortization-chart__stack">
                      {/* Heights are computed from the loan data at runtime.
                          min-height: 2px now lives in CSS (.loan-amortization-chart__segment);
                          empty segments are simply not rendered. */}
                      {d.interest > 0 && (
                        <span
                          className="loan-amortization-chart__segment loan-amortization-chart__segment--interest"
                          style={{ height: `${interestH}%` }}
                        />
                      )}
                      {d.principal > 0 && (
                        <span
                          className="loan-amortization-chart__segment loan-amortization-chart__segment--principal"
                          style={{ height: `${principalH}%` }}
                        />
                      )}
                    </span>
                    <span
                      className="loan-amortization-chart__year"
                      aria-hidden="true"
                    >
                      {showYearLabel(d.y) || isActive ? d.y : ""}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
