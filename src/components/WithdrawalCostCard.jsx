import { useState } from "react";
import {
  withdrawalOpportunityCost,
  fmtCurrency,
  fmtPct,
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

export default function WithdrawalCostCard() {
  const [amount, setAmount] = useState(25000);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(0.07);

  const { lostFV, fvLeft } = withdrawalOpportunityCost(
    amount,
    rate,
    years
  );

  return (
    <div className="rounded-xl border border-border glass shadow-soft p-4">
      <h3 className="text-mono text-[11px] uppercase tracking-wider text-foreground mb-3">
        Withdrawal Cost
      </h3>

      <div className="grid grid-cols-3 gap-2">
        <Field label="Withdraw now" value={amount} onChange={setAmount} step={100} />
        <Field label="Years left" value={years} onChange={setYears} />
        <Field label="Rate" value={rate} onChange={setRate} step={0.001} />
      </div>

      <div className="mt-3 space-y-1 text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">If left to compound</span>
          <span className="font-mono-data text-success">
            {fmtCurrency(fvLeft)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Lost by withdrawing</span>
          <span className="font-mono-data text-destructive">
            {fmtCurrency(lostFV)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-muted-foreground">Forgone return</span>
          <span className="font-mono-data text-foreground">
            {fmtPct(amount > 0 ? lostFV / amount : 0)}
          </span>
        </div>
      </div>
    </div>
  );
}