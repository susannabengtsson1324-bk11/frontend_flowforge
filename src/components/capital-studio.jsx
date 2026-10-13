import PresentValueCompareCard from "./present-value-compare-card.jsx";
import SavingsPlanCard from "./savings-plan-card.jsx";
import WithdrawalCostCard from "./withdrawal-cost-card.jsx";
import FutureValueCard from "./future-value-card.jsx";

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
    <section className="capital-studio" aria-labelledby="capital-studio-title">
      <header className="capital-studio__bar">
        <span className="capital-studio__pipe" aria-hidden="true" />
        <h2 id="capital-studio-title" className="capital-studio__title">
          {text.title}
        </h2>
        <span className="capital-studio__hint">— {text.hint}</span>
      </header>

      <div className="capital-studio__grid">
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
