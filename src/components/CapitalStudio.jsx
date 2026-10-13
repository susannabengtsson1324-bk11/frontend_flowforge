import PresentValueCompareCard from "./presentvaluecomparecard.jsx";
import SavingsPlanCard from "./savingsplancard.jsx";
import WithdrawalCostCard from "./withdrawalcostcard.jsx";
import FutureValueCard from "./futurevaluecard.jsx";

const TEXT = {
  en: {
    title: "Capital Studio",
    hint: "rates follow the Parameter Console; adjust any input to see outcomes update live",
  },
  sv: {
    title: "Kapitalstudio",
    hint: "räntorna följer parameterkonsolen; ändra ett värde så uppdateras resultaten direkt",
  },
};

export default function CapitalStudio({ rate, amount, language = "en" }) {
  const text = TEXT[language] ?? TEXT.en;

  return (
    <section className="cs" aria-labelledby="capital-studio-title">
      <header className="cs__bar">
        <span className="cs__pipe" aria-hidden="true" />
        <h2 id="capital-studio-title" className="cs__title">
          {text.title}
        </h2>
        <span className="cs__hint">— {text.hint}</span>
      </header>

      <div className="cs__grid">
        <FutureValueCard
          defaultAmount={amount}
          defaultRate={rate}
          language={language}
        />
        <PresentValueCompareCard
          defaultAmount={amount}
          defaultRate={rate}
          language={language}
        />
        <SavingsPlanCard defaultRate={rate} language={language} />
        <WithdrawalCostCard
          defaultAmount={amount}
          defaultRate={rate}
          language={language}
        />
      </div>
    </section>
  );
}
