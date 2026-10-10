import PresentValueCompareCard from "./PresentValueCompareCard.jsx";
import SavingsPlanCard from "./SavingsPlanCard.jsx";
import WithdrawalCostCard from "./WithdrawalCostCard.jsx";
import FutureValueCard from "./FutureValueCard.jsx";

export default function CapitalStudio({ rate, amount, language = "en" }) {
  return (
    <section className="cs">
      <div className="cs__bar">
        <span className="cs__pipe" />
        <h2 className="cs__title">Capital Studio</h2>
        <span className="cs__hint">
          — rates follow the Parameter Console; adjust any input to see
          outcomes update live
        </span>
      </div>

      <div className="cs__grid">
        <FutureValueCard defaultAmount={amount} defaultRate={rate} />
        <PresentValueCompareCard defaultAmount={amount} defaultRate={rate} />
        <SavingsPlanCard defaultRate={rate} />
        <WithdrawalCostCard
          defaultAmount={amount}
          defaultRate={rate}
          language={language}
        />
      </div>
    </section>
  );
}
