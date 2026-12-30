import { useId, useState } from "react";
import {
  withdrawalOpportunityCost,
  fmtCurrency,
  fmtPct,
} from "../lib/finance.js";
import { Field, PercentField, Term } from "./capital-studio-parts.jsx";
import { useSyncedState } from "./hooks/use-synced-state.js";

const LABELS = {
  en: {
    title: "Withdrawal cost",
    inputs: "Withdrawal inputs",
    amount: "Withdraw now",
    years: "Years left",
    rate: "Annual rate (%)",
    tax: "Tax/penalty (%)",
    amountHint: "How much you take out.",
    yearsHint: "Years it could have grown.",
    rateHint: "Yearly growth if you wait.",
    taxHint: "Share you pay to withdraw.",
    keep: "You keep today",
    keepName: "you keep today",
    keepHint: "The amount withdrawn minus tax or penalty.",
    taxPaid: "Tax/penalty paid",
    compound: "If left to compound",
    growth: (years) =>
      `Growth forgone over ${years} ${years === 1 ? "year" : "years"}`,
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
    tax: "Skatt/avgift (%)",
    amountHint: "Så mycket du tar ut.",
    yearsHint: "År pengarna kunde ha vuxit.",
    rateHint: "Tillväxt per år om du väntar.",
    taxHint: "Andel du betalar vid uttag.",
    keep: "Du behåller i dag",
    keepName: "du behåller i dag",
    keepHint: "Uttaget belopp minus skatt eller avgift.",
    taxPaid: "Betald skatt/avgift",
    compound: "Om pengarna får växa",
    growth: (years) => `Utebliven tillväxt på ${years} år`,
    growthName: "utebliven tillväxt",
    growthHint:
      "Alternativkostnad: tillväxten du ger upp genom att ta ut pengarna i förtid.",
    perYear: "Utebliven tillväxt per år (snitt)",
    total: "Total kostnad för uttaget",
    totalName: "total kostnad för uttaget",
    totalHint:
      "Vad du får om pengarna ligger kvar, minus vad du behåller i dag.",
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

  // Follow the parent's values until the user edits them here.
  const [amount, setAmount] = useSyncedState(defaultAmount);
  const [rate, setRate] = useSyncedState(defaultRate);
  // Local values: start fixed, the user changes them.
  const [years, setYears] = useState(15);
  const [taxRate, setTaxRate] = useState(0.1);

  const { lostFV, fvLeft } = withdrawalOpportunityCost(amount, rate, years);
  const taxPaid = amount * Math.min(Math.max(taxRate, 0), 1);
  const keepToday = amount - taxPaid;
  const totalCost = fvLeft - keepToday;
  const lostShare = fvLeft > 0 ? totalCost / fvLeft : 0;
  const lostPerYear = years > 0 ? lostFV / years : 0;

  return (
    <article className="capital-studio__card" aria-labelledby={titleId}>
      <header className="capital-studio__header">
        <span className="capital-studio__pipe" aria-hidden="true" />
        <h3 id={titleId} className="capital-studio__title">
          {text.title}
        </h3>
      </header>

      <div className="capital-studio__body">
        <form onSubmit={(event) => event.preventDefault()}>
          <fieldset className="capital-studio__fieldset">
            <legend className="sr-only">{text.inputs}</legend>

            <div className="capital-studio__inputs">
              <Field
                id="withdrawal-amount"
                label={text.amount}
                hint={text.amountHint}
                value={amount}
                onChange={setAmount}
                step={100}
              />
              <Field
                id="withdrawal-years"
                label={text.years}
                hint={text.yearsHint}
                value={years}
                onChange={setYears}
                min={1}
                max={100}
                integer
              />
              <PercentField
                id="withdrawal-rate"
                label={text.rate}
                hint={text.rateHint}
                value={rate}
                onChange={setRate}
              />
              <PercentField
                id="withdrawal-tax"
                label={text.tax}
                hint={text.taxHint}
                value={taxRate}
                onChange={setTaxRate}
              />
            </div>
          </fieldset>
        </form>

        {/* No aria-live: the results change on every keystroke. */}
        <dl className="capital-studio__results">
          <div className="capital-studio__row">
            <dt className="capital-studio__label">
              <Term
                label={text.keep}
                name={text.keepName}
                language={language}
                hint={text.keepHint}
              />
            </dt>
            <dd className="capital-studio__value capital-studio__value--neutral">
              {fmtCurrency(keepToday)}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">{text.taxPaid}</dt>
            <dd className="capital-studio__value capital-studio__value--out">
              {fmtCurrency(taxPaid)}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">{text.compound}</dt>
            <dd className="capital-studio__value capital-studio__value--in">
              {fmtCurrency(fvLeft)}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">
              <Term
                label={text.growth(years)}
                name={text.growthName}
                language={language}
                hint={text.growthHint}
              />
            </dt>
            <dd className="capital-studio__value capital-studio__value--out">
              {fmtCurrency(lostFV)}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">{text.perYear}</dt>
            <dd className="capital-studio__value capital-studio__value--neutral">
              {fmtCurrency(lostPerYear)}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">
              <Term
                label={text.total}
                name={text.totalName}
                language={language}
                hint={text.totalHint}
              />
            </dt>
            <dd className="capital-studio__value capital-studio__value--out">
              {fmtCurrency(totalCost)}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">{text.share}</dt>
            <dd className="capital-studio__value capital-studio__value--neutral">
              {fmtPct(lostShare, 1)}
            </dd>
          </div>
        </dl>

        <p className="capital-studio__note">{text.note}</p>
      </div>
    </article>
  );
}
