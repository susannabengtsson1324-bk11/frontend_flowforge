import { useId } from "react";
import { fmtCurrency, fmtPct, sinkingFundPMT } from "../lib/finance.js";
import { Field, PercentField, Term } from "./capital-studio-parts.jsx";
import { useSyncedState } from "./hooks/use-synced-state.jsx";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group.jsx";

const FREQUENCY_VALUES = [12, 4, 1];

const TEXT = {
  en: {
    title: "Savings Plan",
    inputs: "Savings plan inputs",
    target: "Target future value",
    years: "Years",
    rate: "Annual rate (%)",
    frequencyLabel: "Deposit frequency",
    frequencies: { 12: "Monthly", 4: "Quarterly", 1: "Annual" },
    periodic: "Periodic",
    deposit: (frequency) => `${frequency} deposit`,
    termName: "sinking fund payment",
    hint: "The regular deposit (a sinking fund payment) needed to reach the target. Deposits are made at the end of each period.",
    count: "Number of deposits",
    contributed: "Total contributed",
    interest: "Estimated interest earned",
    share: "Share of target from interest",
    note: "Deposits are made at the end of each period.",
  },
  sv: {
    title: "Sparplan",
    inputs: "Värden för sparplanen",
    target: "Målbelopp (framtida värde)",
    years: "År",
    rate: "Årlig ränta (%)",
    frequencyLabel: "Insättningsfrekvens",
    frequencies: { 12: "Månadsvis", 4: "Kvartalsvis", 1: "Årsvis" },
    periodic: "Periodisk",
    deposit: (frequency) => `${frequency} insättning`,
    termName: "sparfondsbetalning",
    hint: "Den regelbundna insättningen (en sparfondsbetalning) som krävs för att nå målet. Insättningarna görs i slutet av varje period.",
    count: "Antal insättningar",
    contributed: "Totalt insatt",
    interest: "Beräknad ränteintäkt",
    share: "Andel av målet från ränta",
    note: "Insättningarna görs i slutet av varje period.",
  },
};

export default function SavingsPlanCard({
  defaultRate = 0.05,
  language = "en",
}) {
  const t = TEXT[language] ?? TEXT.en;
  const titleId = useId();

  const [target, setTarget] = useSyncedState(1_000_000);
  const [years, setYears] = useSyncedState(20);
  const [rate, setRate] = useSyncedState(defaultRate);
  const [frequency, setFrequency] = useSyncedState(12);

  const frequencyLabel = t.frequencies[frequency] ?? t.periodic;
  const periods = Math.floor(years * frequency);
  const periodRate = rate / frequency;
  const deposit = sinkingFundPMT(target, periodRate, periods);
  const totalContributed = deposit * periods;
  const interestEarned = Math.max(0, target - totalContributed);
  const interestShare = target > 0 ? interestEarned / target : 0;

  return (
    <article className="capital-studio__card" aria-labelledby={titleId}>
      <header className="capital-studio__header">
        <span className="capital-studio__pipe" aria-hidden="true" />
        <h3 id={titleId} className="capital-studio__title">
          {t.title}
        </h3>
      </header>

      <div className="capital-studio__body">
        <fieldset className="capital-studio__fieldset">
          <legend className="sr-only">{t.inputs}</legend>

          <div className="capital-studio__inputs">
            <Field
              id="savings-target"
              label={t.target}
              value={target}
              onChange={setTarget}
              step={1000}
            />
            <Field
              id="savings-years"
              label={t.years}
              value={years}
              onChange={setYears}
              min={1}
              max={100}
              integer
            />
            <PercentField
              id="savings-rate"
              label={t.rate}
              value={rate}
              onChange={setRate}
            />
          </div>
        </fieldset>

        <ToggleGroup
          variant="outline"
          aria-label={t.frequencyLabel}
          className="capital-studio__freq"
          value={String(frequency)}
          onValueChange={(next) => {
            if (next) setFrequency(Number(next));
          }}
        >
          {FREQUENCY_VALUES.map((value) => (
            <ToggleGroupItem
              key={value}
              value={String(value)}
              className="utility-rail__scenario"
            >
              {t.frequencies[value].toUpperCase()}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        {/* No aria-live: the results change on every keystroke. */}
        <dl className="capital-studio__results">
          <div className="capital-studio__row">
            <dt className="capital-studio__label">
              <Term
                label={t.deposit(frequencyLabel)}
                name={t.termName}
                language={language}
                hint={t.hint}
              />
            </dt>
            <dd className="capital-studio__value capital-studio__value--in">
              {fmtCurrency(deposit)}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">{t.count}</dt>
            <dd className="capital-studio__value capital-studio__value--neutral">
              {periods}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">{t.contributed}</dt>
            <dd className="capital-studio__value capital-studio__value--neutral">
              {fmtCurrency(totalContributed)}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">{t.interest}</dt>
            <dd className="capital-studio__value capital-studio__value--in">
              {fmtCurrency(interestEarned)}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">{t.share}</dt>
            <dd className="capital-studio__value capital-studio__value--in">
              {fmtPct(interestShare, 1)}
            </dd>
          </div>
        </dl>

        <p className="capital-studio__note">{t.note}</p>
      </div>
    </article>
  );
}
