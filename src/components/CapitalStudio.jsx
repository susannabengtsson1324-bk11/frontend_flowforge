import PresentValueCompareCard from "./PresentValueCompareCard.jsx";
import SavingsPlanCard from "./SavingsPlanCard.jsx";
import WithdrawalCostCard from "./WithdrawalCostCard.jsx";
import FutureValueCard from "./FutureValueCard.jsx";

export default function CapitalStudio() {
  return (
    <section className="cs">
      <div className="cs__bar">
        <span className="cs__pipe" />
        <h2 className="cs__title">Capital Studio</h2>
        <span className="cs__hint">
          — adjust any rate to see outcomes update live
        </span>
      </div>

      <div className="cs__grid">
        <FutureValueCard />
        <PresentValueCompareCard />
        <SavingsPlanCard />
        <WithdrawalCostCard />
      </div>
    </section>
  );
}