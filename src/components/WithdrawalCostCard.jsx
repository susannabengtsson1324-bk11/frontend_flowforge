import { useState } from "react";
import {
  withdrawalOpportunityCost,
  fmtCurrency,
  fmtPct,
} from "../lib/finance.js";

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

export default function WithdrawalCostCard() {
  const [amount, setAmount] = useState(25000);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(0.07);

  const { lostFV, fvLeft } = withdrawalOpportunityCost(amount, rate, years);

  return (
    <div className="cs__card">
      <div className="cs__header">
        <span className="cs__pipe" />
        <h3 className="cs__title">Withdrawal Cost</h3>
      </div>

      <div className="cs__body">
        <form onSubmit={(event) => event.preventDefault()}>
          <fieldset className="cs__fieldset">
            <legend className="sr-only">Withdrawal inputs</legend>

            <div className="cs__inputs">
              <Field
                id="withdrawal-amount"
                label="Withdraw now"
                value={amount}
                onChange={setAmount}
                step={100}
              />
              <Field
                id="withdrawal-years"
                label="Years left"
                value={years}
                onChange={setYears}
              />
              <Field
                id="withdrawal-rate"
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
            <dt className="cs__label">If left to compound</dt>
            <dd className="cs__value cs__value--in">{fmtCurrency(fvLeft)}</dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">Lost by withdrawing</dt>
            <dd className="cs__value cs__value--out">{fmtCurrency(lostFV)}</dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">Forgone return</dt>
            <dd className="cs__value cs__value--neutral">
              {fmtPct(amount > 0 ? lostFV / amount : 0)}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
