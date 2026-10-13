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
    <section className="gold-strip" role="group" aria-label="Gold price">
      <div className="gold-strip__item">
        <span aria-hidden="true" className="gold-strip__bar" />
        <span className="gold-strip__label gold-strip__label--caps">
          Gold Standard
        </span>
      </div>

      <div className="gold-strip__item">
        <span className="gold-strip__label">Spot</span>
        <span className="gold-strip__num gold-strip__num--spot">
          {fmtCurrency(gold.spotUSD, 2)}/oz
        </span>
      </div>

      <div className="gold-strip__item">
        <span className="gold-strip__label">
          <span aria-hidden="true">{active.flag}</span> {active.code}/oz
        </span>
        <span className="gold-strip__num">{active.perOz.toLocaleString()}</span>
      </div>

      <div className="gold-strip__item">
        <span className="gold-strip__label">
          {amount.toLocaleString()} {active.code} ≈
        </span>
        <span className="gold-strip__num gold-strip__num--grams">
          {fmtNum(value.grams, 3)} g Au
        </span>
      </div>

      <p className="gold-strip__time">
        {gold.live ? "Live rates" : "Sample rates"}, as of{" "}
        <time dateTime={gold.asOf}>{asOf}</time>
      </p>
    </section>
  );
}
