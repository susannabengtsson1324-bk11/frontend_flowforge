import PresentValueCompareCard from "./PresentValueCompareCard.jsx";
import SavingsPlanCard from "./SavingsPlanCard.jsx";
import WithdrawalCostCard from "./WithdrawalCostCard.jsx";
import FutureValueCard from "./FutureValueCard.jsx";

export default function CapitalStudio() {
  return (
    <section className="space-y-4">
      <div className="rounded-xl border border-border glass shadow-soft px-4 py-3 flex items-center gap-2">
        <span className="w-1 h-3 rounded-full gradient-bar" />
        <span className="text-mono text-[11px] uppercase tracking-wider text-foreground">
          Capital Studio
        </span>
        <span className="text-mono text-[10px] text-muted-foreground">
          — adjust any rate to see outcomes update live
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <FutureValueCard />
        <PresentValueCompareCard />
        <SavingsPlanCard />
        <WithdrawalCostCard />
      </div>
    </section>
  );
}