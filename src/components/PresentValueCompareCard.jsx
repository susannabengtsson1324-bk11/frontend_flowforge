import { futureValue, presentValue, fmtCurrency } from "../lib/finance.js";
import { Field, PercentField, Term } from "./CapitalStudioParts.jsx";
import { useSyncedState } from "./hooks/use-synced-state.jsx";

export default function PresentValueCompareCard({
  defaultAmount = 50000,
  defaultRate = 0.06,
}) {
  const [amount, setAmount] = useSyncedState(defaultAmount);
  const [years, setYears] = useSyncedState(8);
  const [rate, setRate] = useSyncedState(defaultRate);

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
                max={100}
              />
              <PercentField
                id="today-later-rate"
                label="Annual rate (%)"
                value={rate}
                onChange={setRate}
              />
            </div>
          </fieldset>
        </form>

        <dl className="cs__results" aria-live="polite">
          <div className="cs__row">
            <dt className="cs__label">X today → grows to</dt>
            <dd className="cs__value cs__value--in">{fmtCurrency(fvToday)}</dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">
              <Term
                label={`X in ${years}y → worth today`}
                hint="Present value: what a future amount is worth today after discounting."
              />
            </dt>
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
