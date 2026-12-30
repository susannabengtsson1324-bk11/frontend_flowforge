import { useId, useState } from "react";
import { fmtCurrency, fmtPct, sinkingFundPMT } from "../lib/finance.js";
import { Field, PercentField, Term } from "./capital-studio-parts.jsx";
import { useSyncedState } from "./hooks/use-synced-state.js";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group.jsx";

const FREQUENCY_VALUES = [12, 4, 1];

const TEXT = {
  en: {
    title: "Savings plan",
    inputs: "Savings plan inputs",
    target: "Target amount (future value)",
    years: "Years",
    rate: "Annual rate (%)",
    targetHint: "How much you want to have.",
    yearsHint: "Whole years, at least 1.",
    rateHint: "Yearly interest, e.g. 4.",
    frequencyLabel: "Deposit frequency",
    frequencies: { 12: "Monthly", 4: "Quarterly", 1: "Annual" },
    // Result label for each frequency; "other" covers any value not listed.
    depositLabels: {
      12: "Monthly deposit",
      4: "Quarterly deposit",
      1: "Annual deposit",
      other: "Regular deposit",
    },
    termName: "sinking fund payment",
    hint: "The regular deposit you need to reach the target. In finance, this is called a sinking fund payment.",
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
    targetHint: "Så mycket du vill ha.",
    yearsHint: "Hela år, minst 1.",
    rateHint: "Ränta per år, t.ex. 4.",
    frequencyLabel: "Hur ofta du sätter in",
    frequencies: { 12: "Månadsvis", 4: "Kvartalsvis", 1: "Årsvis" },
    depositLabels: {
      12: "Insättning per månad",
      4: "Insättning per kvartal",
      1: "Insättning per år",
      other: "Regelbunden insättning",
    },
    termName: "regelbundet sparbelopp",
    hint: "Det belopp du behöver sätta in regelbundet för att nå målet.",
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

  // Local values: start fixed, the user changes them.
  const [target, setTarget] = useState(1_000_000);
  const [years, setYears] = useState(20);
  const [frequency, setFrequency] = useState(12);
  // Follows the app's discount rate until the user edits it here.
  const [rate, setRate] = useSyncedState(defaultRate);

  const depositLabel = t.depositLabels[frequency] ?? t.depositLabels.other;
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
              hint={t.targetHint}
              value={target}
              onChange={setTarget}
              step={1000}
            />
            <Field
              id="savings-years"
              label={t.years}
              hint={t.yearsHint}
              value={years}
              onChange={setYears}
              min={1}
              max={100}
              integer
            />
            <PercentField
              id="savings-rate"
              label={t.rate}
              hint={t.rateHint}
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
              {t.frequencies[value]}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        <dl className="capital-studio__results">
          <div className="capital-studio__row">
            <dt className="capital-studio__label">
              <Term
                label={depositLabel}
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
