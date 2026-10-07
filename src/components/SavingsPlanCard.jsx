import { useState } from "react";
import { fmtCurrency, sinkingFundPMT } from "../lib/finance.js";

function Field({ id, label, value, onChange, step = 1, min = 0 }) {
  return (
    <label htmlFor={id} className="cs__field">
      <span className="cs__label">{label}</span>

      <input
        id={id}
        name={id}
        type="number"
        value={value}
        min={min}
        step={step}
        onChange={(event) => {
          const nextValue = Number(event.target.value);
          onChange(Number.isFinite(nextValue) ? Math.max(min, nextValue) : min);
        }}
        className="cs__input"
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
    <div className="cs__card">
      <div className="cs__header">
        <span className="cs__pipe" />
        <h3 className="cs__title">Savings Plan</h3>
      </div>

      <div className="cs__body">
        <form onSubmit={(event) => event.preventDefault()}>
          <fieldset className="cs__fieldset">
            <legend className="sr-only">Savings plan inputs</legend>

            <div className="cs__inputs">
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
          </fieldset>
        </form>

        <fieldset className="cs__fieldset cs__freq">
          <legend className="sr-only">Deposit frequency</legend>

          {FREQUENCIES.map((item) => {
            const active = frequency === item.value;

            return (
              <button
                key={item.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFrequency(item.value)}
                className="cs__button"
              >
                {item.label}
              </button>
            );
          })}
        </fieldset>

        <dl className="cs__results">
          <div className="cs__row">
            <dt className="cs__label">Deposit per period</dt>
            <dd className="cs__value cs__value--in">{fmtCurrency(deposit)}</dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">Total contributed</dt>
            <dd className="cs__value cs__value--neutral">
              {fmtCurrency(totalContributed)}
            </dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">Estimated interest earned</dt>
            <dd className="cs__value cs__value--in">
              {fmtCurrency(interestEarned)}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
