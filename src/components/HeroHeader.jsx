import { fmtPct, fmtCurrency } from "../lib/finance.js";

export default function HeroHeader({ scenario, npvValue, ear, compounding }) {
  const isContinuous = compounding === "continuous" || compounding === Infinity;

  return (
    <header className="hero">
      <div className="hero__mesh" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__glow hero__glow--top" aria-hidden="true" />
      <div className="hero__glow hero__glow--bottom" aria-hidden="true" />

      <div className="hero__inner">
        <p className="hero__mode">
          <span className="hero__dot" aria-hidden="true" />
          <span className="hero__mode-text">
            TVCE // {isContinuous ? "CONTINUOUS" : "DISCRETE"} MODE
          </span>
        </p>

        <h1 className="hero__title" aria-label="Time Value Capital Engine">
          <span aria-hidden="true">
            <span className="hero__word">
              <span className="hero__initial">T</span>IME
            </span>{" "}
            VALUE
            <br />
            CAPITAL{" "}
            <span className="hero__word">
              <span className="hero__initial">E</span>NGINE
            </span>
          </span>
        </h1>

        <div className="hero__intro">
          <p>
            {scenario.subtitle} — {scenario.description}
          </p>
        </div>

        <dl className="hero__metrics" aria-live="polite">
          <div className="hero__card">
            <dt className="hero-metric-label">Net Present Value</dt>
            <dd className="hero__value hero__value--npv">
              {fmtCurrency(npvValue, 0)}
            </dd>
          </div>

          <div className="hero__card">
            <dt className="hero-metric-label">Effective Annual Rate</dt>
            <dd className="hero__value hero__value--ear">{fmtPct(ear, 4)}</dd>
          </div>
        </dl>
      </div>
    </header>
  );
}
