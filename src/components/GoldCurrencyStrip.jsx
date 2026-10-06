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

  const mutedStyle = { color: "rgb(148, 163, 184)" };
  const numberStyle = { fontFamily: "'Literuynaya', serif" };

  return (
    <section
      className="w-full min-w-0 rounded-xl border border-border glass px-4 py-3 shadow-soft"
      style={{ fontFamily: "'Fredoka', sans-serif" }}
    >
      <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-2 text-[11px]">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-3 w-1 shrink-0 rounded-full gradient-bar"
            style={{
              backgroundImage: "linear-gradient(to bottom, #00ff66, #000000)",
            }}
          />
          <span className="uppercase tracking-wider" style={mutedStyle}>
            Gold Standard
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span style={mutedStyle}>Spot</span>
          <span className="text-secondary" style={numberStyle}>
            {fmtCurrency(gold.spotUSD, 2)}/oz
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span style={mutedStyle}>
            {active.flag} {active.code}/oz
          </span>
          <span style={numberStyle}>{active.perOz.toLocaleString()}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span style={mutedStyle}>
            {amount.toLocaleString()} {active.code} ≈
          </span>
          <span className="text-primary" style={numberStyle}>
            {fmtNum(value.grams, 3)} g Au
          </span>
        </div>

        <time
          dateTime={gold.asOf}
          className="ml-auto text-right text-muted-foreground"
          style={mutedStyle}
        >
          as of {asOf}
        </time>
      </div>
    </section>
  );
}
