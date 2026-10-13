// src/components/loan-balance-tab.jsx
import { useId } from "react";
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { fmtCurrency } from "../lib/finance.js";

const GREEN = "#66ff10";
const ORANGE = "#ff6610";

const TEXT = {
  en: {
    title: "Balance trajectory",
    subtitle: "outstanding balance over loan term",
    continuous: "Continuous",
    discrete: "Discrete",
    alt: "alt",
    current: "current payment",
    payment: "Payment",
    noData: "No balance data available.",
    summary: (start, end, last, current, format) =>
      `Line and area chart of the outstanding balance. It goes from ${format(start)} at payment 0 to ${format(end)} at payment ${last}. The current payment is ${current}.`,
  },
  sv: {
    title: "Skuldutveckling",
    subtitle: "kvarvarande skuld under lånetiden",
    continuous: "Kontinuerlig",
    discrete: "Diskret",
    alt: "alt.",
    current: "aktuell betalning",
    payment: "Betalning",
    noData: "Ingen skulddata tillgänglig.",
    summary: (start, end, last, current, format) =>
      `Linje- och ytdiagram över kvarvarande skuld. Den går från ${format(start)} vid betalning 0 till ${format(end)} vid betalning ${last}. Aktuell betalning är ${current}.`,
  },
};

// Custom tooltip so it is styled with classes instead of Recharts' inline
// contentStyle / labelStyle / itemStyle props.
function ChartTooltip({ active, payload, label, format, names, paymentLabel }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="flowforge-chart__tooltip flowforge-chart__tooltip--compact">
      <p className="flowforge-chart__tooltip-title">
        {paymentLabel} {label}
      </p>
      {payload.map((item) => (
        <p key={item.dataKey} className="flowforge-chart__tooltip-row">
          <span>{names[item.dataKey]}</span>
          <strong>{format(item.value)}</strong>
        </p>
      ))}
    </div>
  );
}

// Balance trajectory chart, styled like the Loan Workbench chart (.lb panel).
// Solid area = selected discounting, dashed line = the alternative.
// `format` lets the parent pass a formatter that follows the sidebar currency/language.
export default function LoanBalanceCurve({
  data,
  currentMonth,
  compounding,
  language = "en",
  format = (value) => fmtCurrency(value, 0),
}) {
  const text = TEXT[language] ?? TEXT.en;
  const titleId = useId();
  // useId() returns ":r1:"; colons are awkward inside url(#...), so strip them.
  const gradId = `bal-grad-${useId().replace(/:/g, "")}`;

  const isContinuous = compounding === "continuous";
  const selectedLabel = isContinuous ? text.continuous : text.discrete;
  const altLabel = isContinuous ? text.discrete : text.continuous;

  const first = data?.[0];
  const last = data?.[data.length - 1];
  const summary =
    first && last
      ? text.summary(
          first.balance,
          last.balance,
          last.month,
          currentMonth,
          format,
        )
      : text.noData;

  return (
    <section className="loan-builder" aria-labelledby={titleId}>
      <header className="loan-builder__header">
        <span className="loan-builder__pipe" aria-hidden="true" />
        <h3 id={titleId} className="loan-builder__title">
          {text.title}
        </h3>
        <span className="loan-builder__subtitle">{text.subtitle}</span>
      </header>

      <div className="loan-builder__body">
        {/* The SVG has no text alternative of its own, so the chart is exposed
            as one image with a written summary. */}
        <div className="flowforge-chart" role="img" aria-label={summary}>
          <ResponsiveContainer width="100%" height="100%">
            {/* ComposedChart so the dashed Line renders next to the Area */}
            <ComposedChart
              data={data}
              margin={{ top: 8, right: 12, bottom: 4, left: 4 }}
            >
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={GREEN} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={GREEN} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} />
              {/* Numeric axis, so the current-payment marker works even when it
                  falls between the sampled points */}
              <XAxis
                dataKey="month"
                type="number"
                domain={[0, "dataMax"]}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tickFormatter={(v) => format(v)}
                tickLine={false}
                axisLine={false}
                width={84}
              />
              <Tooltip
                content={
                  <ChartTooltip
                    format={format}
                    paymentLabel={text.payment}
                    names={{ balance: selectedLabel, altBalance: altLabel }}
                  />
                }
              />
              <Area
                type="monotone"
                dataKey="balance"
                stroke={GREEN}
                strokeWidth={1.5}
                fill={`url(#${gradId})`}
              />
              <Line
                type="monotone"
                dataKey="altBalance"
                stroke={ORANGE}
                strokeWidth={1.25}
                strokeDasharray="4 4"
                dot={false}
              />
              <ReferenceLine
                x={currentMonth}
                stroke="#fff"
                strokeOpacity={0.55}
                strokeWidth={1.5}
                strokeDasharray="2 2"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="flowforge-chart__legend">
          <span className="flowforge-chart__legend-item">
            <span
              className="flowforge-chart__indicator flowforge-chart__indicator--line flowforge-chart__indicator--green"
              aria-hidden="true"
            />
            {selectedLabel}
          </span>
          <span className="flowforge-chart__legend-item">
            <span
              className="flowforge-chart__indicator flowforge-chart__indicator--dashed flowforge-chart__indicator--orange"
              aria-hidden="true"
            />
            {altLabel} ({text.alt})
          </span>
          <span className="flowforge-chart__legend-item">
            <span
              className="flowforge-chart__indicator flowforge-chart__indicator--dashed flowforge-chart__indicator--white"
              aria-hidden="true"
            />
            {text.current}
          </span>
        </div>
      </div>
    </section>
  );
}
