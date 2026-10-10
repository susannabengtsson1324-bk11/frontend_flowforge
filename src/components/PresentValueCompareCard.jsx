import { futureValue, presentValue, fmtCurrency } from "../lib/finance.js";
import { Field, PercentField, Term } from "./CapitalStudioParts.jsx";
import { useSyncedState } from "./hooks/use-synced-state.jsx";

export default function PresentValueCompareCard({
  defaultAmount = 50000,
  defaultRate = 0.06,
}) {
  const [amount, setAmount] = useSyncedState(defaultAmount);
  const [later, setLater] = useSyncedState(Math.round(defaultAmount * 1.5));
  const [years, setYears] = useSyncedState(8);
  const [rate, setRate] = useSyncedState(defaultRate);

  const fvToday = futureValue(amount, rate, years);
  const pvLater = presentValue(later, rate, years);
  const difference = pvLater - amount;

  let verdict = "Equal";
  let tone = "neutral";
  if (difference > 0.5) {
    verdict = "Wait for Y";
    tone = "in";
  } else if (difference < -0.5) {
    verdict = "Take X today";
    tone = "out";
  }

  return (
    <div className="cs__card">
      <div className="cs__header">
        <span className="cs__pipe" />
        <h3 className="cs__title">Today vs Later</h3>
      </div>

      <div className="cs__body">
        <fieldset className="cs__fieldset">
          <legend className="sr-only">Comparison inputs</legend>

          <div className="cs__inputs">
            <Field
              id="today-later-amount"
              label="Amount X (today)"
              value={amount}
              onChange={setAmount}
              step={100}
            />
            <Field
              id="today-later-later"
              label="Amount Y (later)"
              value={later}
              onChange={setLater}
              step={100}
            />
            <Field
              id="today-later-years"
              label="Years until Y"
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

        <dl className="cs__results" aria-live="polite">
          <div className="cs__row">
            <dt className="cs__label">X today grows to (in {years}y)</dt>
            <dd className="cs__value cs__value--neutral">
              {fmtCurrency(fvToday)}
            </dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">
              <Term
                label={`Y in ${years}y is worth today`}
                hint="Present value: what a future amount is worth today after discounting."
              />
            </dt>
            <dd className="cs__value cs__value--neutral">
              {fmtCurrency(pvLater)}
            </dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">Y today minus X</dt>
            <dd className={`cs__value cs__value--${tone}`}>
              {fmtCurrency(difference)}
            </dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">Better choice</dt>
            <dd className={`cs__value cs__value--${tone}`}>{verdict}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
