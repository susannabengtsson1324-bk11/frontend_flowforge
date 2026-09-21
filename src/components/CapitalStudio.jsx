import PresentValueCompareCard from "./PresentValueCompareCard.jsx";
import SavingsPlanCard from "./SavingsPlanCard.jsx";
import WithdrawalCostCard from "./WithdrawalCostCard.jsx";
import FutureValueCard from "./FutureValueCard.jsx";

export default function CapitalStudio() {
  return (
    <section className="w-full min-w-0 space-y-3 sm:space-y-4">
      <div className="flex min-w-0 flex-col items-start gap-2 rounded-xl border border-border glass px-3 py-3 shadow-soft sm:flex-row sm:items-center sm:gap-2 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-3 w-1 shrink-0 rounded-full gradient-bar" />

          <span className="text-mono text-[10px] uppercase tracking-[0.12em] text-foreground sm:text-[11px] sm:tracking-wider">
            Capital Studio
          </span>
        </div>

        <span className="break-words text-mono text-[10px] leading-relaxed text-muted-foreground">
          — adjust any rate to see outcomes update live
        </span>
      </div>

      <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
        <FutureValueCard />
        <PresentValueCompareCard />
        <SavingsPlanCard />
        <WithdrawalCostCard />
      </div>
    </section>
  );
}