import { useState } from "react";
import { fmtCurrency, sinkingFundPMT } from "../lib/finance.js";

function Field({ id, label, value, onChange, step = 1, min = 0 }) {
  return (
    <label htmlFor={id} className="block">
      <span className="text-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <input
        id={id}
        type="number"
        value={value}
        min={min}
        step={step}
        onChange={(event) => {
          const nextValue = Number(event.target.value);
          onChange(Number.isFinite(nextValue) ? Math.max(min, nextValue) : min);
        }}
        className="mt-1 w-full rounded-lg border border-border bg-surface-raised/40 px-2 py-1.5 font-mono-data text-sm text-foreground outline-none focus:border-primary"
      />
    </label>
  );
}

const FREQUENCIES = [
  { label: "Monthly", value: 12 },
  { label: "Quarterly", value: 4 },
  { label: "Annual", value: 1 },
];

export default function SavingsPlanCard() {
  const [target, setTarget] = useState(1_000_000);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(0.05);
  const [frequency, setFrequency] = useState(12);

  const periods = Math.floor(years * frequency);
  const periodRate = rate / frequency;
  const deposit = sinkingFundPMT(target, periodRate, periods);
  const totalContributed = deposit * periods;
  const interestEarned = Math.max(0, target - totalContributed);

  return (
    <section className="rounded-xl border border-border glass p-4 shadow-soft">
      <h2 className="mb-3 text-mono text-[11px] uppercase tracking-wider text-foreground">
        Savings Plan
      </h2>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <Field
          id="savings-target"
          label="Target future value"
          value={target}
          onChange={setTarget}
          step={1000}
        />
        <Field
          id="savings-years"
          label="Years"
          value={years}
          onChange={(value) => setYears(Math.floor(value))}
          min={1}
        />
        <Field
          id="savings-rate"
          label="Annual rate (decimal; 0.05 = 5%)"
          value={rate}
          onChange={setRate}
          step={0.001}
        />
      </div>

      <fieldset className="mt-3">
        <legend className="sr-only">Deposit frequency</legend>
        <div className="flex gap-1">
          {FREQUENCIES.map((item) => {
            const active = frequency === item.value;

            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFrequency(item.value)}
                className={`flex-1 rounded-md border px-2 py-1 text-mono text-[10px] ${
                  active
                    ? "border-primary/50 bg-primary/10 text-primary"
                    : "border-border text-muted-foreground"
                }`}
              >
                {item.label.toUpperCase()}
              </button>
            );
          })}
        </div>
      </fieldset>

      <dl className="mt-3 space-y-1 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Deposit per period</dt>
          <dd className="font-mono-data text-primary">
            {fmtCurrency(deposit)}
          </dd>
        </div>

        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Total contributed</dt>
          <dd className="font-mono-data text-foreground">
            {fmtCurrency(totalContributed)}
          </dd>
        </div>

        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Estimated interest earned</dt>
          <dd className="font-mono-data text-success">
            {fmtCurrency(interestEarned)}
          </dd>
        </div>
      </dl>
    </section>
  );
}