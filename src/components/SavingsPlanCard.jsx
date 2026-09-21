import { useState } from "react";
import { sinkingFundPMT, fmtCurrency } from "../lib/finance.js";

function Field({ label, value, onChange, step = 1 }) {
  return (
    <label className="block">
      <span className="text-mono text-[10px] text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
      <input
        type="number"
        value={value}
        min="0"
        step={step}
        onChange={(event) => onChange(Number(event.target.value) || 0)}
        className="mt-1 w-full bg-surface-raised/40 border border-border rounded-lg px-2 py-1.5 text-foreground font-mono-data text-sm outline-none focus:border-primary"
      />
    </label>
  );
}

const frequencies = [
  { label: "Monthly", value: 12 },
  { label: "Quarterly", value: 4 },
  { label: "Annual", value: 1 },
];

export default function SavingsPlanCard() {
  const [target, setTarget] = useState(1000000);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(0.05);
  const [frequency, setFrequency] = useState(12);

  const periods = years * frequency;
  const periodRate = rate / frequency;
  const deposit = sinkingFundPMT(target, periodRate, periods);
  const totalContributed = deposit * periods;

  return (
    <div className="rounded-xl border border-border glass shadow-soft p-4">
      <h3 className="text-mono text-[11px] uppercase tracking-wider text-foreground mb-3">
        Savings Plan
      </h3>

      <div className="grid grid-cols-3 gap-2">
        <Field label="Target FV" value={target} onChange={setTarget} step={1000} />
        <Field label="Years" value={years} onChange={setYears} />
        <Field
          label="Rate"
          value={rate}
          onChange={setRate}
          step={0.001}
        />
      </div>

      <div className="flex gap-1 mt-2">
        {frequencies.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setFrequency(item.value)}
            className={`flex-1 px-2 py-1 rounded-md text-mono text-[10px] border ${
              frequency === item.value
                ? "border-primary/50 text-primary bg-primary/10"
                : "border-border text-muted-foreground"
            }`}
          >
            {item.label.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="mt-3 space-y-1 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Deposit / period</span>
          <span className="font-mono-data text-primary">
            {fmtCurrency(deposit)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Total contributed</span>
          <span className="font-mono-data text-foreground">
            {fmtCurrency(totalContributed)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Interest earned</span>
          <span className="font-mono-data text-success">
            {fmtCurrency(target - totalContributed)}
          </span>
        </div>
      </div>
    </div>
  );
}