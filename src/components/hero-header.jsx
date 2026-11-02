import { fmtPct, fmtCurrency } from "../lib/finance.js";

const TEXT = {
  en: {
    discrete: "Discrete mode",
    continuous: "Continuous mode",
    npv: "Net present value",
    ear: "Effective annual rate",
  },
  sv: {
    discrete: "Diskret läge",
    continuous: "Kontinuerligt läge",
    npv: "Nettonuvärde",
    ear: "Effektiv årsränta",
  },
};

export default function HeroHeader({
  scenario,
  npvValue,
  ear,
  compounding,
  language = "en",
  onCta,
}) {
  const text = TEXT[language] ?? TEXT.en;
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
            <span aria-hidden="true">TVCE // </span>
            {isContinuous ? text.continuous : text.discrete}
          </span>
        </p>

        {/* Product name: kept in English in both languages. */}
        <h1 className="hero__title">
          <span className="sr-only">Time Value Capital Engine</span>
          <span aria-hidden="true">
            <span className="hero__line">
              <span className="hero__initial">T</span>IME{" "}
              <span className="hero__initial">V</span>
              <span className="kern-tight">A</span>LUE
            </span>
            <br />
            <span className="hero__line">
              <span className="hero__initial">C</span>APIT
              <span className="kern-tight">A</span>L{" "}
              <span className="hero__initial">E</span>NGINE
            </span>
          </span>
        </h1>

        <div className="hero__intro">
          <p className="hero__lead">{scenario.subtitle}</p>
          <p className="hero__description">{scenario.description}</p>

          {/* Call to action: shown only when App passes onCta */}
          {onCta && scenario.cta && (
            <button type="button" className="hero__cta" onClick={onCta}>
              {scenario.cta} <span aria-hidden="true">→</span>
            </button>
          )}
        </div>

        <dl className="hero__metrics">
          <div className="hero__card">
            <dt className="hero-metric-label">{text.npv}</dt>
            <dd className="hero__value hero__value--npv">
              {fmtCurrency(npvValue, 0)}
            </dd>
          </div>

          <div className="hero__card">
            <dt className="hero-metric-label">{text.ear}</dt>
            <dd className="hero__value hero__value--ear">{fmtPct(ear, 4)}</dd>
          </div>
        </dl>
      </div>
    </header>
  );
}
