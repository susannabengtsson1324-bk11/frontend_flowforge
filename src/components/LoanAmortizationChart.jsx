import { useMemo, useState } from "react";
import { loanSchedule, fmtCurrency } from "../lib/finance.js";

export default function LoanAmortizationChart({ loan }) {
  const [selectedYear, setSelectedYear] = useState(1);
  const [hoveredYear, setHoveredYear] = useState(null);

  const yearly = useMemo(() => {
    const { rows } = loanSchedule(
      loan.principal,
      loan.annualRate,
      loan.years,
      loan.frequency,
    );

    let balance = loan.principal;

    return Array.from({ length: loan.years }, (_, index) => {
      const slice = rows.slice(
        index * loan.frequency,
        (index + 1) * loan.frequency,
      );

      const principal = slice.reduce((sum, row) => sum + row.principal, 0);
      const interest = slice.reduce((sum, row) => sum + row.interest, 0);

      balance = Math.max(balance - principal, 0);

      return {
        year: index + 1,
        principal,
        interest,
        payment: principal + interest,
        balance,
      };
    });
  }, [loan]);

  const selected = yearly.find((item) => item.year === selectedYear);
  const hovered = yearly.find((item) => item.year === hoveredYear);

  const chart = useMemo(() => {
    const width = 900;
    const height = 340;
    const left = 58;
    const right = 24;
    const top = 24;
    const bottom = 48;
    const chartWidth = width - left - right;
    const chartHeight = height - top - bottom;

    const maxPayment = Math.max(
      ...yearly.map((item) => item.payment),
      1,
    );
    const maxBalance = Math.max(loan.principal, 1);
    const gap = chartWidth / Math.max(yearly.length, 1);
    const barWidth = Math.max(8, Math.min(26, gap * 0.62));
    const baseline = top + chartHeight;

    const bars = yearly.map((item, index) => {
      const x = left + index * gap + (gap - barWidth) / 2;
      const principalHeight =
        (item.principal / maxPayment) * chartHeight;
      const interestHeight =
        (item.interest / maxPayment) * chartHeight;
      const totalHeight = principalHeight + interestHeight;

      return {
        ...item,
        x,
        centerX: x + barWidth / 2,
        width: barWidth,
        principalY: baseline - principalHeight,
        interestY: baseline - totalHeight,
        principalHeight,
        interestHeight,
        totalHeight,
        balanceY:
          baseline - (item.balance / maxBalance) * chartHeight,
      };
    });

    return {
      width,
      height,
      left,
      top,
      chartWidth,
      chartHeight,
      baseline,
      bars,
    };
  }, [loan.principal, yearly]);

  if (!yearly.length) {
    return (
      <section className="rounded-xl border border-border glass p-4">
        <p className="text-sm text-muted-foreground">
          No amortization data available.
        </p>
      </section>
    );
  }

  const selectYear = (year) => {
    setSelectedYear(year);
  };

  const showDatatip = (year) => {
    setHoveredYear(year);
  };

  const hideDatatip = () => {
    setHoveredYear(null);
  };

  const tooltipBar = chart.bars.find(
    (item) => item.year === hoveredYear,
  );

  const tooltipWidth = 190;
  const tooltipHeight = 96;
  const tooltipX = tooltipBar
    ? Math.min(
        Math.max(tooltipBar.centerX - tooltipWidth / 2, chart.left),
        chart.left + chart.chartWidth - tooltipWidth,
      )
    : 0;
  const tooltipY = 8;

  return (
    <section className="min-w-0 rounded-xl border border-border glass shadow-soft">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <h3 className="text-mono text-[11px] uppercase tracking-wider text-foreground">
          Loan Timeline · You vs Bank
        </h3>

        <div className="flex flex-wrap gap-3 text-mono text-[10px]">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-success" />
            Principal
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm bg-primary" />
            Interest
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-foreground" />
            Balance
          </span>
        </div>
      </header>

      {selected && (
        <div className="grid grid-cols-2 gap-3 border-b border-border px-4 py-3 sm:grid-cols-4">
          <div>
            <span className="text-mono text-[10px] text-muted-foreground">
              Year
            </span>
            <strong className="block text-sm text-foreground">
              {selected.year}
            </strong>
          </div>

          <div>
            <span className="text-mono text-[10px] text-muted-foreground">
              Payment
            </span>
            <strong className="block text-sm text-foreground">
              {fmtCurrency(selected.payment, 0)}
            </strong>
          </div>

          <div>
            <span className="text-mono text-[10px] text-muted-foreground">
              Interest
            </span>
            <strong className="block text-sm text-primary">
              {fmtCurrency(selected.interest, 0)}
            </strong>
          </div>

          <div>
            <span className="text-mono text-[10px] text-muted-foreground">
              Balance
            </span>
            <strong className="block text-sm text-success">
              {fmtCurrency(selected.balance, 0)}
            </strong>
          </div>
        </div>
      )}

      <div className="overflow-x-auto p-4">
        <svg
          viewBox={`0 0 ${chart.width} ${chart.height}`}
          className="h-auto min-w-[680px] w-full"
          role="img"
          aria-label="Clickable yearly loan amortization chart"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setSelectedYear(null);
              hideDatatip();
            }
          }}
        >
          <line
            x1={chart.left}
            x2={chart.left}
            y1={chart.top}
            y2={chart.baseline}
            stroke="currentColor"
            className="text-border"
          />

          <line
            x1={chart.left}
            x2={chart.left + chart.chartWidth}
            y1={chart.baseline}
            y2={chart.baseline}
            stroke="currentColor"
            className="text-border"
          />

          <polyline
            points={chart.bars
              .map((item) => `${item.centerX},${item.balanceY}`)
              .join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-foreground"
          />

          {chart.bars.map((item) => {
            const isSelected = item.year === selectedYear;
            const visibleWidth = Math.max(item.width - 4, 4);

            return (
              <g
                key={item.year}
                role="button"
                tabIndex={0}
                aria-label={`Select year ${item.year}`}
                className="cursor-pointer"
                onClick={() => selectYear(item.year)}
                onMouseEnter={() => showDatatip(item.year)}
                onMouseLeave={hideDatatip}
                onFocus={() => showDatatip(item.year)}
                onBlur={hideDatatip}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    selectYear(item.year);
                  }

                  if (event.key === "Escape") {
                    hideDatatip();
                  }
                }}
              >
                <title>
                  {`Year ${item.year}: payment ${fmtCurrency(item.payment, 0)}, principal ${fmtCurrency(item.principal, 0)}, interest ${fmtCurrency(item.interest, 0)}, balance ${fmtCurrency(item.balance, 0)}`}
                </title>

                <rect
                  x={item.x - 6}
                  y={chart.top}
                  width={item.width + 12}
                  height={chart.chartHeight}
                  fill="transparent"
                />

                <rect
                  x={item.x + 2}
                  y={item.principalY}
                  width={visibleWidth}
                  height={item.principalHeight}
                  rx="2"
                  className={
                    isSelected ? "fill-success" : "fill-success/70"
                  }
                />

                <rect
                  x={item.x + 2}
                  y={item.interestY}
                  width={visibleWidth}
                  height={item.interestHeight}
                  rx="2"
                  className={
                    isSelected ? "fill-primary" : "fill-primary/70"
                  }
                />

                <circle
                  cx={item.centerX}
                  cy={item.balanceY}
                  r={isSelected ? 6 : 3}
                  className="fill-foreground"
                />

                {(item.year === 1 ||
                  item.year === yearly.length ||
                  item.year % 5 === 0) && (
                  <text
                    x={item.centerX}
                    y={chart.height - 16}
                    textAnchor="middle"
                    className="fill-muted-foreground text-[10px]"
                  >
                    Y{item.year}
                  </text>
                )}
              </g>
            );
          })}

          {hovered && tooltipBar && (
            <g
              pointerEvents="none"
              transform={`translate(${tooltipX}, ${tooltipY})`}
            >
              <rect
                width={tooltipWidth}
                height={tooltipHeight}
                rx="6"
                fill="#050505"
                stroke="currentColor"
                strokeWidth="1"
                className="text-border"
                opacity="0.96"
              />

              <text
                x="10"
                y="18"
                className="fill-foreground text-[11px] font-semibold"
              >
                Year {hovered.year}
              </text>

              <text
                x="10"
                y="38"
                className="fill-muted-foreground text-[10px]"
              >
                Payment: {fmtCurrency(hovered.payment, 0)}
              </text>

              <text
                x="10"
                y="55"
                className="fill-success text-[10px]"
              >
                Principal: {fmtCurrency(hovered.principal, 0)}
              </text>

              <text
                x="10"
                y="72"
                className="fill-primary text-[10px]"
              >
                Interest: {fmtCurrency(hovered.interest, 0)}
              </text>

              <text
                x="10"
                y="89"
                className="fill-foreground text-[10px]"
              >
                Balance: {fmtCurrency(hovered.balance, 0)}
              </text>
            </g>
          )}
        </svg>
      </div>
    </section>
  );
}