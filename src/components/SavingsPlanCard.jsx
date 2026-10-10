import { fmtCurrency, sinkingFundPMT } from "../lib/finance.js";
import { Field, PercentField, Term } from "./CapitalStudioParts.jsx";
import { useSyncedState } from "./hooks/use-synced-state.jsx";
import { ToggleGroup, ToggleGroupItem } from "./UI/togglegroup.jsx";

const FREQUENCIES = [
  { label: "Monthly", value: 12 },
  { label: "Quarterly", value: 4 },
  { label: "Annual", value: 1 },
];

export default function SavingsPlanCard({ defaultRate = 0.05 }) {
  const [target, setTarget] = useSyncedState(1_000_000);
  const [years, setYears] = useSyncedState(20);
  const [rate, setRate] = useSyncedState(defaultRate);
  const [frequency, setFrequency] = useSyncedState(12);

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
                onChange={setYears}
                min={1}
                max={100}
                integer
              />
              <PercentField
                id="savings-rate"
                label="Annual rate (%)"
                value={rate}
                onChange={setRate}
              />
            </div>
          </fieldset>
        </form>

        <ToggleGroup
          variant="outline"
          aria-label="Deposit frequency"
          className="cs__freq"
          value={String(frequency)}
          onValueChange={(next) => setFrequency(Number(next))}
        >
          {FREQUENCIES.map((item) => (
            <ToggleGroupItem
              key={item.value}
              value={String(item.value)}
              className="utility-rail__scenario"
            >
              {item.label.toUpperCase()}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        <dl className="cs__results" aria-live="polite">
          <div className="cs__row">
            <dt className="cs__label">
              <Term
                label="Deposit per period"
                hint="The regular deposit (a sinking fund payment) needed to reach the target."
              />
            </dt>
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
