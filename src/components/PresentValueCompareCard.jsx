import { useState } from "react";
import {
  futureValue,
  presentValue,
  fmtCurrency,
} from "../lib/finance.js";

function Field({ label, value, onChange, step = 1 }) {
  return (
    <label className="block">
      <span className="text-mono text-[10px] text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
      <input
        type="number"
        min="0"
        value={value}
        step={step}
        onChange={(event) => onChange(Number(event.target.value) || 0)}
        className="mt-1 w-full bg-surface-raised/40 border border-border rounded-lg px-2 py-1.5 text-foreground font-mono-data text-sm outline-none focus:border-primary"
      />
    </label>
  );
}

export default function PresentValueCompareCard() {
  const [amount, setAmount] = useState(50000);
  const [years, setYears] = useState(8);
  const [rate, setRate] = useState(0.06);

  const fvToday = futureValue(amount, rate, years);
  const pvLater = presentValue(amount, rate, years);
  const verdict = fvToday > amount ? "Take it today" : "Wait for it later";

  return (
    <div className="rounded-xl border border-border glass shadow-soft p-4">
      <h3 className="text-mono text-[11px] uppercase tracking-wider text-foreground mb-3">
        Today vs Later
      </h3>

      <div className="grid grid-cols-3 gap-2">
        <Field label="Amount X" value={amount} onChange={setAmount} step={100} />
        <Field label="Years" value={years} onChange={setYears} />
        <Field label="Rate" value={rate} onChange={setRate} step={0.001} />
      </div>

      <div className="mt-3 space-y-1 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">X today → grows to</span>
          <span className="font-mono-data text-success">
            {fmtCurrency(fvToday)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">
            X in {years}y → worth today
          </span>
          <span className="font-mono-data text-secondary">
            {fmtCurrency(pvLater)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Rate outcome</span>
          <span className="font-mono-data text-success">{verdict}</span>
        </div>
      </div>
    </div>
  );
}