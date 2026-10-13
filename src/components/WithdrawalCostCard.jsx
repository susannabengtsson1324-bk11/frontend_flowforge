import { useId } from "react";
import {
  withdrawalOpportunityCost,
  fmtCurrency,
  fmtPct,
} from "../lib/finance.js";
import { Field, PercentField, Term } from "./capitalstudioparts.jsx";
import { useSyncedState } from "./hooks/use-synced-state.jsx";

const LABELS = {
  en: {
    title: "Withdrawal Cost",
    inputs: "Withdrawal inputs",
    amount: "Withdraw now",
    years: "Years left",
    rate: "Annual rate (%)",
    tax: "Tax / penalty (%)",
    keep: "You keep today",
    keepName: "you keep today",
    keepHint: "The amount withdrawn minus tax or penalty.",
    taxPaid: "Tax / penalty paid",
    compound: "If left to compound",
    growth: (years) => `Growth forgone over ${years} years`,
    growthName: "growth forgone",
    growthHint:
      "Opportunity cost: the growth you give up by taking the money out early.",
    perYear: "Average growth forgone per year",
    total: "Total cost of withdrawing",
    totalName: "total cost of withdrawing",
    totalHint: "What leaving it invested gives you, minus what you keep today.",
    share: "Share of the invested value lost",
    note: "Assumes the full amount would stay invested at the annual rate, compounded yearly, and the tax or penalty is paid once on withdrawal.",
  },
  sv: {
    title: "Kostnad för uttag",
    inputs: "Uppgifter om uttag",
    amount: "Ta ut nu",
    years: "År kvar",
    rate: "Årlig ränta (%)",
    tax: "Skatt / avgift (%)",
    keep: "Du behåller idag",
    keepName: "du behåller idag",
    keepHint: "Uttaget belopp minus skatt eller avgift.",
    taxPaid: "Betald skatt / avgift",
    compound: "Om pengarna får växa",
    growth: (years) => `Utebliven tillväxt på ${years} år`,
    growthName: "utebliven tillväxt",
    growthHint:
      "Alternativkostnad: tillväxten du ger upp genom att ta ut pengarna i förtid.",
    perYear: "Utebliven tillväxt per år (snitt)",
    total: "Total kostnad för uttaget",
    totalName: "total kostnad för uttaget",
    totalHint:
      "Vad du får om pengarna ligger kvar, minus vad du behåller idag.",
    share: "Andel av det placerade värdet som går förlorad",
    note: "Förutsätter att hela beloppet skulle ligga kvar till den årliga räntan, med årlig ränta på ränta, och att skatten eller avgiften betalas en gång vid uttaget.",
  },
};

export default function WithdrawalCostCard({
  defaultAmount = 25000,
  defaultRate = 0.07,
  language = "en",
}) {
  const text = LABELS[language] ?? LABELS.en;
  const titleId = useId();
  const [amount, setAmount] = useSyncedState(defaultAmount);
  const [years, setYears] = useSyncedState(15);
  const [rate, setRate] = useSyncedState(defaultRate);
  const [taxRate, setTaxRate] = useSyncedState(0.1);

  const { lostFV, fvLeft } = withdrawalOpportunityCost(amount, rate, years);
  const taxPaid = amount * Math.min(Math.max(taxRate, 0), 1);
  const keepToday = amount - taxPaid;
  const totalCost = fvLeft - keepToday;
  const lostShare = fvLeft > 0 ? totalCost / fvLeft : 0;
  const lostPerYear = years > 0 ? lostFV / years : 0;

  return (
    <article className="cs__card" aria-labelledby={titleId}>
      <header className="cs__header">
        <span className="cs__pipe" aria-hidden="true" />
        <h3 id={titleId} className="cs__title">
          {text.title}
        </h3>
      </header>

      <div className="cs__body">
        <form onSubmit={(event) => event.preventDefault()}>
          <fieldset className="cs__fieldset">
            <legend className="sr-only">{text.inputs}</legend>

            <div className="cs__inputs">
              <Field
                id="withdrawal-amount"
                label={text.amount}
                value={amount}
                onChange={setAmount}
                step={100}
              />
              <Field
                id="withdrawal-years"
                label={text.years}
                value={years}
                onChange={setYears}
                max={100}
              />
              <PercentField
                id="withdrawal-rate"
                label={text.rate}
                value={rate}
                onChange={setRate}
              />
              <PercentField
                id="withdrawal-tax"
                label={text.tax}
                value={taxRate}
                onChange={setTaxRate}
              />
            </div>
          </fieldset>
        </form>

        {/* No aria-live: the results change on every keystroke. */}
        <dl className="cs__results">
          <div className="cs__row">
            <dt className="cs__label">
              <Term
                label={text.keep}
                name={text.keepName}
                language={language}
                hint={text.keepHint}
              />
            </dt>
            <dd className="cs__value cs__value--neutral">
              {fmtCurrency(keepToday)}
            </dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">{text.taxPaid}</dt>
            <dd className="cs__value cs__value--out">{fmtCurrency(taxPaid)}</dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">{text.compound}</dt>
            <dd className="cs__value cs__value--in">{fmtCurrency(fvLeft)}</dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">
              <Term
                label={text.growth(years)}
                name={text.growthName}
                language={language}
                hint={text.growthHint}
              />
            </dt>
            <dd className="cs__value cs__value--out">{fmtCurrency(lostFV)}</dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">{text.perYear}</dt>
            <dd className="cs__value cs__value--neutral">
              {fmtCurrency(lostPerYear)}
            </dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">
              <Term
                label={text.total}
                name={text.totalName}
                language={language}
                hint={text.totalHint}
              />
            </dt>
            <dd className="cs__value cs__value--out">
              {fmtCurrency(totalCost)}
            </dd>
          </div>

          <div className="cs__row">
            <dt className="cs__label">{text.share}</dt>
            <dd className="cs__value cs__value--neutral">
              {fmtPct(lostShare, 1)}
            </dd>
          </div>
        </dl>

        <p className="cs__note">{text.note}</p>
      </div>
    </article>
  );
}
