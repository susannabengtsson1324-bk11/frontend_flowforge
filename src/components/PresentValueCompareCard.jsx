import { useState } from "react";
import { futureValue, presentValue, fmtCurrency } from "../lib/finance.js";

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

export default function PresentValueCompareCard() {
  const [amount, setAmount] = useState(50000);
  const [years, setYears] = useState(8);
  const [rate, setRate] = useState(0.06);

  const fvToday = futureValue(amount, rate, years);
  const pvLater = presentValue(amount, rate, years);
  const verdict = fvToday > amount ? "Take it today" : "Wait for it later";

  return (
    <div className="cs__card">
      <div className="cs__header">
        <span className="cs__pipe" />
        <h3 className="cs__title">Today vs Later</h3>
      </div>

      <div className="cs__body">
        <form onSubmit={(event) => event.preventDefault()}>
          <fieldset className="cs__fieldset">
            <legend className="sr-only">Comparison inputs</legend>

            <div className="cs__inputs">
              <Field
                id="today-later-amount"
                label="Amount X"
                value={amount}
                onChange={setAmount}
                step={100}
              />
              <Field
                id="today-later-years"
                label="Years"
                value={years}
                onChange={setYears}
              />
              <Field
                id="today-later-rate"
                label="Rate"
                value={rate}
                onChange={setRate}
                step={0.001}
              />
            </div>
          </fieldset>
        </form>

        <dl className="cs__results">
          <div className="cs__row">
            <dt className="cs__label">X today → grows to</dt>
            <dd className="cs__value cs__value--in">{fmtCurrency(fvToday)}</dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">X in {years}y → worth today</dt>
            <dd className="cs__value cs__value--neutral">
              {fmtCurrency(pvLater)}
            </dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">Rate outcome</dt>
            <dd className="cs__value cs__value--in">{verdict}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
