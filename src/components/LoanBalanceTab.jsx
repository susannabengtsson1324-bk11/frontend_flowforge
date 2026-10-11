// src/components/LoanBalanceCurve.jsx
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

// Balance trajectory chart, styled like the Loan Workbench chart (.lb panel).
// Solid area = selected discounting, dashed line = the alternative.
// `format` lets the parent pass a formatter that follows the sidebar currency/language.
export default function LoanBalanceCurve({
  data,
  currentMonth,
  compounding,
  format = (value) => fmtCurrency(value, 0),
}) {
  const selectedLabel = compounding === "continuous" ? "Continuous" : "Discrete";
  const altLabel = compounding === "continuous" ? "Discrete" : "Continuous";

  return (
    <section className="lb" aria-labelledby="loan-balance-title">
      <header className="lb__header">
        <span className="lb__pipe" aria-hidden="true" />
        <h3 id="loan-balance-title" className="lb__title">
          Balance trajectory
        </h3>
        <span className="lb__subtitle">outstanding balance over loan term</span>
      </header>

      <div className="lb__body">
        <div className="flowforge-chart">
          <ResponsiveContainer width="100%" height="100%">
            {/* ComposedChart so the dashed Line renders next to the Area */}
            <ComposedChart
              data={data}
              margin={{ top: 8, right: 12, bottom: 4, left: 4 }}
            >
              <defs>
                <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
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
                contentStyle={{
                  background: "#000",
                  border: "1px solid rgb(102 255 16 / 35%)",
                  borderRadius: 8,
                  boxShadow: "0 0 16px rgb(102 255 16 / 12%)",
                  fontFamily: "var(--font-heading)",
                  fontSize: 10,
                }}
                labelStyle={{ color: "rgb(255 255 255 / 70%)" }}
                itemStyle={{ color: "#fff" }}
                formatter={(v, name) => [
                  format(v),
                  name === "balance" ? selectedLabel : altLabel,
                ]}
                labelFormatter={(m) => `Payment ${m}`}
              />
              <Area
                type="monotone"
                dataKey="balance"
                stroke={GREEN}
                strokeWidth={1.5}
                fill="url(#balGrad)"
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
              className="flowforge-chart__indicator flowforge-chart__indicator--line"
              style={{ "--indicator-color": GREEN }}
            />
            {selectedLabel}
          </span>
          <span className="flowforge-chart__legend-item">
            <span
              className="flowforge-chart__indicator flowforge-chart__indicator--dashed"
              style={{ "--indicator-color": ORANGE }}
            />
            {altLabel} (alt)
          </span>
          <span className="flowforge-chart__legend-item">
            <span
              className="flowforge-chart__indicator flowforge-chart__indicator--dashed"
              style={{ "--indicator-color": "#fff" }}
            />
            current payment
          </span>
        </div>
      </div>
    </section>
  );
}