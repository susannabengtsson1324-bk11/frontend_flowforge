import { goldValue, fmtCurrency, fmtNum } from "../lib/finance.js";

export default function GoldCurrencyStrip({
  gold,
  amount = 10000,
  currencyCode = "SEK",
}) {
  if (!gold?.currencies?.length) return null;

  const active =
    gold.currencies.find((currency) => currency.code === currencyCode) ??
    gold.currencies[0];

  const value = goldValue(amount, active.perOz);
  const asOf = new Date(gold.asOf).toLocaleString("sv-SE", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <section className="w-full min-w-0 rounded-xl border border-border glass px-3 py-3 shadow-soft sm:px-4">
      <div className="flex min-w-0 flex-col items-start gap-2 text-mono text-[10px] leading-relaxed sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-2 sm:text-[11px]">
        <strong className="text-muted-foreground uppercase tracking-[0.12em]">
          Gold Standard
        </strong>

        <span className="min-w-0 break-words">
          <span className="text-muted-foreground">Spot </span>
          <span className="text-secondary">
            {fmtCurrency(gold.spotUSD, 2)}/oz
          </span>
        </span>

        <span className="min-w-0 break-words">
          <span className="text-muted-foreground">
            {active.flag} {active.code}/oz{" "}
          </span>
          {active.perOz.toLocaleString()}
        </span>

        <span className="min-w-0 break-words">
          <span className="text-muted-foreground">
            {amount.toLocaleString()} {active.code} ≈{" "}
          </span>
          <span className="text-primary">
            {fmtNum(value.grams, 3)} g Au
          </span>
        </span>

        <time
          dateTime={gold.asOf}
          className="text-muted-foreground sm:ml-auto"
        >
          as of {asOf}
        </time>
      </div>
    </section>
  );
}