import { useId } from "react";
import { futureValue, presentValue, fmtCurrency } from "../lib/finance.js";
import { Field, PercentField, Term } from "./capital-studio-parts.jsx";
import { useSyncedState } from "./hooks/use-synced-state.js";

const TEXT = {
  en: {
    title: "Today vs Later",
    inputs: "Comparison inputs",
    amountX: "Amount X (today)",
    amountY: "Amount Y (later)",
    yearsUntil: "Years until Y",
    rate: "Annual rate (%)",
    amountXHint: "What you could get today.",
    amountYHint: "What you could get later.",
    yearsUntilHint: "How long you wait for Y.",
    rateHint: "Yearly return you expect.",
    grows: (years) => `X today grows to (in ${years}y)`,
    worth: (years) => `Y in ${years}y is worth today`,
    termName: "present value",
    hint: "Present value: what a future amount is worth today after discounting.",
    difference: "Y today minus X",
    better: "Better choice",
    equal: "Equal",
    waitForY: "Wait for Y",
    takeX: "Take X today",
  },
  sv: {
    title: "Idag eller senare",
    inputs: "Värden att jämföra",
    amountX: "Belopp X (idag)",
    amountY: "Belopp Y (senare)",
    yearsUntil: "År till Y",
    rate: "Årlig ränta (%)",
    amountXHint: "Det du kan få idag.",
    amountYHint: "Det du kan få senare.",
    yearsUntilHint: "Så länge du väntar på Y.",
    rateHint: "Avkastning du räknar med.",
    grows: (years) => `X idag växer till (om ${years} år)`,
    worth: (years) => `Y om ${years} år är värt idag`,
    termName: "nuvärde",
    hint: "Nuvärde: vad ett framtida belopp är värt idag efter diskontering.",
    difference: "Y idag minus X",
    better: "Bättre val",
    equal: "Lika",
    waitForY: "Vänta på Y",
    takeX: "Ta X idag",
  },
};

export default function PresentValueCompareCard({
  defaultAmount = 50000,
  defaultRate = 0.06,
  language = "en",
}) {
  const t = TEXT[language] ?? TEXT.en;
  const titleId = useId();

  const [amount, setAmount] = useSyncedState(defaultAmount);
  const [later, setLater] = useSyncedState(Math.round(defaultAmount * 1.5));
  const [years, setYears] = useSyncedState(8);
  const [rate, setRate] = useSyncedState(defaultRate);

  const fvToday = futureValue(amount, rate, years);
  const pvLater = presentValue(later, rate, years);
  const difference = pvLater - amount;

  let verdict = t.equal;
  let tone = "neutral";
  if (difference > 0.5) {
    verdict = t.waitForY;
    tone = "in";
  } else if (difference < -0.5) {
    verdict = t.takeX;
    tone = "out";
  }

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
              id="today-later-amount"
              label={t.amountX}
              hint={t.amountXHint}
              value={amount}
              onChange={setAmount}
              step={100}
            />
            <Field
              id="today-later-later"
              label={t.amountY}
              hint={t.amountYHint}
              value={later}
              onChange={setLater}
              step={100}
            />
            <Field
              id="today-later-years"
              label={t.yearsUntil}
              hint={t.yearsUntilHint}
              value={years}
              onChange={setYears}
              max={100}
            />
            <PercentField
              id="today-later-rate"
              label={t.rate}
              hint={t.rateHint}
              value={rate}
              onChange={setRate}
            />
          </div>
        </fieldset>

        <dl className="capital-studio__results">
          <div className="capital-studio__row">
            <dt className="capital-studio__label">{t.grows(years)}</dt>
            <dd className="capital-studio__value capital-studio__value--neutral">
              {fmtCurrency(fvToday)}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">
              <Term
                label={t.worth(years)}
                name={t.termName}
                language={language}
                hint={t.hint}
              />
            </dt>
            <dd className="capital-studio__value capital-studio__value--neutral">
              {fmtCurrency(pvLater)}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">{t.difference}</dt>
            <dd
              className={`capital-studio__value capital-studio__value--${tone}`}
            >
              {fmtCurrency(difference)}
            </dd>
          </div>

          <div className="capital-studio__row">
            <dt className="capital-studio__label">{t.better}</dt>
            <dd
              className={`capital-studio__value capital-studio__value--${tone}`}
            >
              {verdict}
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
