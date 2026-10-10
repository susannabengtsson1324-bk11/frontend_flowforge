import { futureValue, fmtCurrency, fmtPct } from "../lib/finance.js";
import { Field, PercentField, Term } from "./CapitalStudioParts.jsx";
import { useSyncedState } from "./hooks/use-synced-state.jsx";

export default function FutureValueCard({
  defaultAmount = 10000,
  defaultRate = 0.07,
}) {
  const [amount, setAmount] = useSyncedState(defaultAmount);
  const [years, setYears] = useSyncedState(10);
  const [rate, setRate] = useSyncedState(defaultRate);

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
                max={100}
              />
              <PercentField
                id="future-value-rate"
                label="Annual rate (%)"
                value={rate}
                onChange={setRate}
              />
            </div>
          </fieldset>
        </form>

        <dl className="cs__results" aria-live="polite">
          <div className="cs__row">
            <dt className="cs__label">
              <Term
                label={`FV after ${years}y`}
                hint="Future value: what the amount grows to with compound interest."
              />
            </dt>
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
