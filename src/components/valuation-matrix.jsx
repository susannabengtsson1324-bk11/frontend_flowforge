import { useId, useState } from "react";
import { ChevronRight } from "lucide-react";
import {
  annuityPresentValue,
  calculateIrr,
  calculateNpv,
  fmtCurrency,
  fmtPct,
  growingAnnuityPresentValue,
  growingPerpetuityPresentValue,
  perpetuityPresentValue,
} from "../lib/finance.js";
import Abbr from "./ui/abbr.jsx";

const LABELS = {
  en: {
    title: "Valuation matrix",
    na: "Not available",
    intro:
      "Annuities and perpetuities are shown as present values: what all the future payments are worth today.",
    symbolsLabel: "Symbols in the formulas",
    symbols: [
      {
        key: "pmt",
        symbol: <Abbr title="Payment">PMT</Abbr>,
        meaning: "payment per period",
      },
      { key: "r", symbol: "r", meaning: "discount rate" },
      { key: "g", symbol: "g", meaning: "yearly growth" },
      { key: "n", symbol: "n", meaning: "number of periods" },
    ],
    // Full form at first use; the abbreviation follows in brackets.
    npv: (
      <>
        Net present value (<Abbr title="Net present value">NPV</Abbr>)
      </>
    ),
    irr: (
      <>
        Internal rate of return (
        <Abbr title="Internal rate of return">IRR</Abbr>)
      </>
    ),
    annuity: "Annuity",
    growingAnnuity: "Growing annuity",
    perpetuity: "Perpetuity",
    growingPerpetuity: "Growing perpetuity",
    compounding: {
      1: "compounded yearly",
      4: "compounded quarterly",
      12: "compounded monthly",
      Infinity: "compounded continuously",
    },
    npvNote: (count, rate, compounding) =>
      `The sum of ${count} cash flows, each discounted to today at r = ${rate}, ${compounding}.`,
    irrNote: (
      <>
        The rate at which <Abbr title="Net present value">NPV</Abbr> is zero.
      </>
    ),
    irrAbove:
      "Above the discount rate: the investment beats your required return.",
    irrBelow:
      "Below the discount rate: the investment misses your required return.",
    irrNone: "Needs at least one positive and one negative cash flow.",
    needsPositiveRate: "Needs r > 0.",
    needsRateAboveGrowth: "Needs r > g.",
    needsPeriods: "Needs n > 0.",
    positive: "positive",
    negative: "negative",
    above: "above the required return",
    below: "below the required return",
    vs: "vs",
  },
  sv: {
    title: "Värderingsmatris",
    na: "Saknas",
    intro:
      "Annuiteter och eviga annuiteter visas som nuvärden: vad alla framtida betalningar är värda i dag.",
    symbolsLabel: "Symboler i formlerna",
    symbols: [
      { key: "pmt", symbol: "PMT", meaning: "betalning per period" },
      { key: "r", symbol: "r", meaning: "diskonteringsränta" },
      { key: "g", symbol: "g", meaning: "årlig tillväxt" },
      { key: "n", symbol: "n", meaning: "antal perioder" },
    ],
    // Written out in full, like the rest of the Swedish text.
    npv: "Nettonuvärde",
    irr: "Internränta",
    annuity: "Annuitet",
    growingAnnuity: "Växande annuitet",
    perpetuity: "Evig annuitet",
    growingPerpetuity: "Växande evig annuitet",
    compounding: {
      1: "med årlig ränta på ränta",
      4: "med ränta på ränta per kvartal",
      12: "med ränta på ränta per månad",
      Infinity: "med kontinuerlig ränta på ränta",
    },
    npvNote: (count, rate, compounding) =>
      `Summan av ${count} kassaflöden, vart och ett diskonterat till i dag med r = ${rate}, ${compounding}.`,
    irrNote: "Räntan där nettonuvärdet blir noll.",
    irrAbove:
      "Över diskonteringsräntan: investeringen slår ditt avkastningskrav.",
    irrBelow:
      "Under diskonteringsräntan: investeringen når inte ditt avkastningskrav.",
    irrNone: "Kräver minst ett positivt och ett negativt kassaflöde.",
    needsPositiveRate: "Kräver r > 0.",
    needsRateAboveGrowth: "Kräver r > g.",
    needsPeriods: "Kräver n > 0.",
    positive: "positivt",
    negative: "negativt",
    above: "över avkastningskravet",
    below: "under avkastningskravet",
    vs: "mot",
  },
};

/* The result at the end of a formula, highlighted in green. */
function Result({ children }) {
  return <strong className="valuation-matrix__result">{children}</strong>;
}

/* One row: a button with label and value; the explanation opens below it.
   The details have up to four parts, each on its own line:
   note (what it means) → formula or comparison → verdict → reason (why n/a).
   signLabel is what screen readers hear instead of the ▲/▼ symbol. */
function Row({
  label,
  value,
  note,
  formula,
  verdict,
  reason,
  positive = true,
  signLabel,
  text,
}) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const available = !reason;

  return (
    <div className="valuation-matrix__row">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={() => setOpen((current) => !current)}
        className={`valuation-matrix__button${open ? " valuation-matrix__button--open" : ""}`}
      >
        <ChevronRight
          aria-hidden="true"
          className={`valuation-matrix__chevron${open ? " valuation-matrix__chevron--open" : ""}`}
        />
        <span className="valuation-matrix__label">{label}</span>
        {available ? (
          <span
            className={`valuation-matrix__value ${
              positive
                ? "valuation-matrix__value--in"
                : "valuation-matrix__value--out"
            }`}
          >
            <span aria-hidden="true" className="valuation-matrix__sign">
              {positive ? "▲" : "▼"}
            </span>
            <span className="sr-only">
              {signLabel ?? (positive ? text.positive : text.negative)}{" "}
            </span>
            {value}
          </span>
        ) : (
          <span className="valuation-matrix__value valuation-matrix__value--na">
            {text.na}
          </span>
        )}
      </button>

      {/* Always rendered, so aria-controls points at an element that exists. */}
      <div id={detailsId} className="valuation-matrix__details" hidden={!open}>
        {note && <p className="valuation-matrix__note">{note}</p>}
        {formula && available && (
          <p className="valuation-matrix__formula">{formula}</p>
        )}
        {verdict && available && (
          <p className="valuation-matrix__verdict">{verdict}</p>
        )}
        {reason && <p className="valuation-matrix__reason">{reason}</p>}
      </div>
    </div>
  );
}

export default function ValuationMatrix({
  cashflows = [],
  params = {},
  annuity = {},
  language = "en",
}) {
  const text = LABELS[language] ?? LABELS.en;
  const titleId = useId();
  const rate = Number(params.discountRate) || 0;
  const growth = Number(annuity.growth) || 0;
  const payment = Number(annuity.pmt) || 0;
  const periods = Math.max(0, Number(annuity.n) || 0);

  // Same discounting as the hero, so both show the same NPV.
  const discounting = {
    compounding: params.compounding,
    frequency: params.frequency,
  };
  const frequencyKey =
    params.compounding === "continuous" ? Infinity : params.frequency;
  const compoundingText = text.compounding[frequencyKey] ?? text.compounding[1];

  const npvValue = calculateNpv(rate, cashflows, discounting);
  const irrValue = calculateIrr(cashflows);
  const annuityValue = annuityPresentValue(rate, periods, payment);
  const growingAnnuityValue = growingAnnuityPresentValue(
    rate,
    growth,
    periods,
    payment,
  );
  const perpetuityValue = perpetuityPresentValue(rate, payment);
  const growingPerpetuityValue = growingPerpetuityPresentValue(
    rate,
    growth,
    payment,
  );

  const pct = (value) => fmtPct(value, 3);
  const money = (value) => fmtCurrency(value, 0);
  const periodsReason = periods > 0 ? "" : text.needsPeriods;
  const irrAboveRate = irrValue >= rate;

  return (
    <section className="valuation-matrix" aria-labelledby={titleId}>
      <header className="valuation-matrix__header">
        <span className="valuation-matrix__pipe" aria-hidden="true" />
        <h4 id={titleId} className="valuation-matrix__title">
          {text.title}
        </h4>
      </header>

      <div className="valuation-matrix__intro">
        <p>{text.intro}</p>
        <dl
          className="valuation-matrix__symbols"
          aria-label={text.symbolsLabel}
        >
          {text.symbols.map(({ key, symbol, meaning }) => (
            <div key={key} className="valuation-matrix__symbol">
              <dt>{symbol}</dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="valuation-matrix__body">
        <Row
          text={text}
          label={text.npv}
          value={money(npvValue)}
          positive={npvValue >= 0}
          reason={Number.isFinite(npvValue) ? "" : text.na}
          note={text.npvNote(cashflows.length, pct(rate), compoundingText)}
        />
        <Row
          text={text}
          label={text.irr}
          value={pct(irrValue)}
          positive={irrAboveRate}
          signLabel={irrAboveRate ? text.above : text.below}
          reason={Number.isFinite(irrValue) ? "" : text.irrNone}
          note={text.irrNote}
          formula={
            <>
              <strong
                className={`valuation-matrix__compare ${
                  irrAboveRate
                    ? "valuation-matrix__compare--in"
                    : "valuation-matrix__compare--out"
                }`}
              >
                {pct(irrValue)}
              </strong>{" "}
              {text.vs} {pct(rate)}
            </>
          }
          verdict={irrAboveRate ? text.irrAbove : text.irrBelow}
        />
        <Row
          text={text}
          label={text.annuity}
          value={money(annuityValue)}
          positive={annuityValue >= 0}
          reason={periodsReason}
          formula={
            <>
              PMT × [1 − (1 + r)<sup>−n</sup>] / r
              <br />= {money(payment)} × [1 − (1 + {pct(rate)})
              <sup>−{periods}</sup>] / {pct(rate)}
              <br />= <Result>{money(annuityValue)}</Result>
            </>
          }
        />
        <Row
          text={text}
          label={text.growingAnnuity}
          value={money(growingAnnuityValue)}
          positive={growingAnnuityValue >= 0}
          reason={periodsReason}
          formula={
            <>
              PMT × [1 − ((1 + g) / (1 + r))<sup>n</sup>] / (r − g)
              <br />= {money(payment)} × [1 − ((1 + {pct(growth)}) / (1 +{" "}
              {pct(rate)}))<sup>{periods}</sup>] / ({pct(rate)} − {pct(growth)})
              <br />= <Result>{money(growingAnnuityValue)}</Result>
            </>
          }
        />
        <Row
          text={text}
          label={text.perpetuity}
          value={money(perpetuityValue)}
          positive={perpetuityValue >= 0}
          reason={rate > 0 ? "" : text.needsPositiveRate}
          formula={
            <>
              PMT / r
              <br />= {money(payment)} / {pct(rate)}
              <br />= <Result>{money(perpetuityValue)}</Result>
            </>
          }
        />
        <Row
          text={text}
          label={text.growingPerpetuity}
          value={money(growingPerpetuityValue)}
          positive={growingPerpetuityValue >= 0}
          reason={rate > growth ? "" : text.needsRateAboveGrowth}
          formula={
            <>
              PMT / (r − g)
              <br />= {money(payment)} / ({pct(rate)} − {pct(growth)})
              <br />= <Result>{money(growingPerpetuityValue)}</Result>
            </>
          }
        />
      </div>
    </section>
  );
}
