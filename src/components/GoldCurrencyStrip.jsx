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
    <section className="rounded-xl border border-border glass shadow-soft px-4 py-3">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-mono text-[11px]">
        <strong className="text-muted-foreground uppercase tracking-wider">
          Gold Standard
        </strong>

        <span>
          <span className="text-muted-foreground">Spot </span>
          <span className="text-secondary">
            {fmtCurrency(gold.spotUSD, 2)}/oz
          </span>
        </span>

        <span>
          <span className="text-muted-foreground">
            {active.flag} {active.code}/oz{" "}
          </span>
          {active.perOz.toLocaleString()}
        </span>

        <span>
          <span className="text-muted-foreground">
            {amount.toLocaleString()} {active.code} ≈{" "}
          </span>
          <span className="text-primary">
            {fmtNum(value.grams, 3)} g Au
          </span>
        </span>

        <span className="ml-auto text-muted-foreground">as of {asOf}</span>
      </div>
    </section>
  );
}