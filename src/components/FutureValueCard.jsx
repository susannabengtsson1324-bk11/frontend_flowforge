import { useState } from "react";
import { futureValue, fmtCurrency, fmtPct } from "../lib/finance.js";

function Field({ id, label, value, onChange, step = 1 }) {
  return (
    <label htmlFor={id} className="cs__field">
      <span className="cs__label">{label}</span>

      <input
        id={id}
        name={id}
        type="number"
        min="0"
        value={value}
        step={step}
        onChange={(event) => onChange(Number(event.target.value) || 0)}
        className="cs__input"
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
    <div className="cs__card">
      <div className="cs__header">
        <span className="cs__pipe" />
        <h3 className="cs__title">Future Value</h3>
      </div>

      <div className="cs__body">
        <form onSubmit={(event) => event.preventDefault()}>
          <fieldset className="cs__fieldset">
            <legend className="sr-only">Investment inputs</legend>

            <div className="cs__inputs">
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

        <dl className="cs__results">
          <div className="cs__row">
            <dt className="cs__label">FV after {years}y</dt>
            <dd className="cs__value cs__value--in">{fmtCurrency(fv, 0)}</dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">Gain</dt>
            <dd className="cs__value cs__value--in">{fmtCurrency(gain, 0)}</dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">Growth</dt>
            <dd className="cs__value cs__value--neutral">
              {fmtPct(growth, 2)}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}