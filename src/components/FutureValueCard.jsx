import { useState } from "react";
import { futureValue, fmtCurrency, fmtPct } from "../lib/finance.js";

function Field({ id, label, value, onChange, step = 1 }) {
  return (
    <label htmlFor={id} className="block min-w-0">
      <span className="text-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </span>

      <input
        id={id}
        name={id}
        type="number"
        min="0"
        value={value}
        step={step}
        onChange={(event) => onChange(Number(event.target.value) || 0)}
        className="mt-1 w-full rounded-lg border border-border bg-surface-raised/40 px-2 py-1.5 text-sm text-foreground outline-none focus:border-primary"
      />
    </label>
  );
}

export default function FutureValueCard() {
  const [amount, setAmount] = useState(10000);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(0.07);

  const fv = futureValue(amount, rate, years);
  const gain = fv - amount;
  const growth = amount > 0 ? gain / amount : 0;

  return (
    <div className="min-w-0 rounded-xl border border-border glass p-4 shadow-soft">
      <h3 className="mb-3 text-mono text-[11px] uppercase tracking-wider text-foreground">
        Future Value
      </h3>

      <form onSubmit={(event) => event.preventDefault()}>
        <fieldset className="form-section">
          <legend>Investment inputs</legend>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <Field
              id="future-value-amount"
              label="Amount"
              value={amount}
              onChange={setAmount}
              step={100}
            />
            <Field
              id="future-value-years"
              label="Years"
              value={years}
              onChange={setYears}
            />
            <Field
              id="future-value-rate"
              label="Rate (decimal; 0.07 = 7%)"
              value={rate}
              onChange={setRate}
              step={0.001}
            />
          </div>
        </fieldset>
      </form>

      <div className="mt-3 space-y-1 text-sm">
        <div className="flex min-w-0 justify-between gap-3">
          <span className="text-muted-foreground">FV after {years}y</span>
          <span className="font-mono-data text-secondary">
            {fmtCurrency(fv, 0)}
          </span>
        </div>

        <div className="flex min-w-0 justify-between gap-3">
          <span className="text-muted-foreground">Gain</span>
          <span className="font-mono-data text-success">
            {fmtCurrency(gain, 0)}
          </span>
        </div>

        <div className="flex min-w-0 justify-between gap-3">
          <span className="text-muted-foreground">Growth</span>
          <span className="font-mono-data text-foreground">
            {fmtPct(growth, 2)}
          </span>
        </div>
      </div>
    </div>
  );
}