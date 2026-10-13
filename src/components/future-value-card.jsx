import { useId } from "react";
import { futureValue, fmtCurrency, fmtPct } from "../lib/finance.js";
import { Field, PercentField, Term } from "./capital-studio-parts.jsx";
import { useSyncedState } from "./hooks/use-synced-state.jsx";

const TEXT = {
  en: {
    title: "Future Value",
    inputs: "Investment inputs",
    amount: "Amount",
    years: "Years",
    rate: "Annual rate (%)",
    fvAfter: (years) => `FV after ${years}y`,
    termName: "future value",
    hint: "Future value: what the amount grows to with compound interest.",
    gain: "Gain",
    growth: "Growth",
  },
  sv: {
    title: "Framtida värde",
    inputs: "Värden för investeringen",
    amount: "Belopp",
    years: "År",
    rate: "Årlig ränta (%)",
    fvAfter: (years) => `Framtida värde efter ${years} år`,
    termName: "framtida värde",
    hint: "Framtida värde: vad beloppet växer till med ränta på ränta.",
    gain: "Vinst",
    growth: "Tillväxt",
  },
};

export default function FutureValueCard({
  defaultAmount = 10000,
  defaultRate = 0.07,
  language = "en",
}) {
  const t = TEXT[language] ?? TEXT.en;
  const titleId = useId();
  const [amount, setAmount] = useSyncedState(defaultAmount);
  const [years, setYears] = useSyncedState(10);
  const [rate, setRate] = useSyncedState(defaultRate);

  const fv = futureValue(amount, rate, years);
  const gain = fv - amount;
  const growth = amount > 0 ? gain / amount : 0;

  return (
    <article className="capital-studio__card" aria-labelledby={titleId}>
      <header className="capital-studio__header">
        <span className="capital-studio__pipe" aria-hidden="true" />
        <h3 id={titleId} className="capital-studio__title">
          {t.title}
        </h3>
      </header>

      <div className="capital-studio__body">
        <form onSubmit={(event) => event.preventDefault()}>
          <fieldset className="capital-studio__fieldset">
            <legend className="sr-only">{t.inputs}</legend>

            <div className="capital-studio__inputs">
              <Field
                id="future-value-amount"
                label={t.amount}
                value={amount}
                onChange={setAmount}
                step={100}
              />
              <Field
                id="future-value-years"
                label={t.years}
                value={years}
                onChange={setYears}
                max={100}
              />
              <PercentField
                id="future-value-rate"
                label={t.rate}
                value={rate}
                onChange={setRate}
              />
            </div>
          </fieldset>
        </form>

        {/* No aria-live: the results change on every keystroke. */}
        <dl className="capital-studio__results">
          <div className="capital-studio__row">
            <dt className="capital-studio__label">
              <Term
                label={t.fvAfter(years)}
                name={t.termName}
                language={language}
                hint={t.hint}
              />
            </dt>
            <dd className="capital-studio__value capital-studio__value--in">
              {fmtCurrency(fv, 0)}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">{t.gain}</dt>
            <dd className="capital-studio__value capital-studio__value--in">
              {fmtCurrency(gain, 0)}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">{t.growth}</dt>
            <dd className="capital-studio__value capital-studio__value--neutral">
              {fmtPct(growth, 2)}
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
