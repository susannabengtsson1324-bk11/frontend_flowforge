import {
  withdrawalOpportunityCost,
  fmtCurrency,
  fmtPct,
} from "../lib/finance.js";
import { Field, PercentField, Term } from "./CapitalStudioParts.jsx";
import { useSyncedState } from "./hooks/use-synced-state.jsx";

export default function WithdrawalCostCard({
  defaultAmount = 25000,
  defaultRate = 0.07,
}) {
  const [amount, setAmount] = useSyncedState(defaultAmount);
  const [years, setYears] = useSyncedState(15);
  const [rate, setRate] = useSyncedState(defaultRate);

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
                max={100}
              />
              <PercentField
                id="withdrawal-rate"
                label="Annual rate (%)"
                value={rate}
                onChange={setRate}
              />
            </div>
          </fieldset>
        </form>

        <dl className="cs__results" aria-live="polite">
          <div className="cs__row">
            <dt className="cs__label">If left to compound</dt>
            <dd className="cs__value cs__value--in">{fmtCurrency(fvLeft)}</dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">
              <Term
                label="Lost by withdrawing"
                hint="Opportunity cost: the growth you give up by taking the money out early."
              />
            </dt>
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
