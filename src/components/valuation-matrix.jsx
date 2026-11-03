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
    na: "n/a",
    npv: "NPV",
    irr: "IRR",
    annuity: "Annuity PV",
    growingAnnuity: "Growing annuity",
    perpetuity: "Perpetuity",
    growingPerpetuity: "Growing perpetuity",
    npvNote: (rate, count) =>
      `Σ CFₜ / (1+r)ᵗ with r=${rate} over ${count} cash flows.`,
    irrNote: (
      <>
        Rate where <Abbr title="Net present value">NPV</Abbr> equals zero, using
        each cash flow's t value.
      </>
    ),
    irrAbove:
      "Above the discount rate: the project beats your required return.",
    irrBelow:
      "Below the discount rate: the project misses your required return.",
    irrNone: "Needs at least one positive and one negative cash flow.",
    needsPositiveRate: "Needs r > 0.",
    needsRateAboveGrowth: "Needs r > g.",
    needsPeriods: "Needs n > 0.",
    positive: "positive",
    negative: "negative",
    vs: "vs",
  },
  sv: {
    title: "Värderingsmatris",
    na: "saknas",
    npv: "Nuvärde (NPV)",
    irr: "Internränta (IRR)",
    annuity: "Annuitet, nuvärde",
    growingAnnuity: "Växande annuitet",
    perpetuity: "Evig annuitet",
    growingPerpetuity: "Växande evig annuitet",
    npvNote: (rate, count) =>
      `Σ CFₜ / (1+r)ᵗ med r=${rate} över ${count} kassaflöden.`,
    irrNote:
      "Räntan där nettonuvärdet blir noll, med varje kassaflödes t-värde.",
    irrAbove: "Över diskonteringsräntan: projektet slår ditt avkastningskrav.",
    irrBelow:
      "Under diskonteringsräntan: projektet når inte ditt avkastningskrav.",
    irrNone: "Kräver minst ett positivt och ett negativt kassaflöde.",
    needsPositiveRate: "Kräver r > 0.",
    needsRateAboveGrowth: "Kräver r > g.",
    needsPeriods: "Kräver n > 0.",
    positive: "positivt",
    negative: "negativt",
    vs: "mot",
  },
};

function Row({ label, value, formula, reason, positive = true, text }) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const available = !reason;
  const sign = positive ? "▲" : "▼";

  return (
    <div className="valuation-matrix__row">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={() => setOpen((current) => !current)}
        className={`valuation-matrix__button ${open ? "valuation-matrix__button--open" : ""}`}
      >
        <ChevronRight
          aria-hidden="true"
          className={`valuation-matrix__chevron ${open ? "valuation-matrix__chevron--open" : ""}`}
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
              {sign}
            </span>
            <span className="valuation-matrix__sr">
              {positive ? text.positive : text.negative}{" "}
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
        {formula && <p className="valuation-matrix__formula">{formula}</p>}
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

  const npvValue = calculateNpv(rate, cashflows);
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

  // irrNote is JSX in English (it holds <Abbr>), so it is combined in a
  // fragment. A template string would print "[object Object]".
  const irrFormula = (
    <>
      {text.irrNote}
      {Number.isFinite(irrValue)
        ? ` ${pct(irrValue)} ${text.vs} ${pct(rate)}. ${
            irrValue >= rate ? text.irrAbove : text.irrBelow
          }`
        : ""}
    </>
  );

  return (
    <section className="valuation-matrix" aria-labelledby={titleId}>
      <header className="valuation-matrix__header">
        <span className="valuation-matrix__pipe" aria-hidden="true" />
        <h4 id={titleId} className="valuation-matrix__title">
          {text.title}
        </h4>
      </header>

      <div className="valuation-matrix__body">
        <Row
          text={text}
          label={text.npv}
          value={money(npvValue)}
          positive={npvValue >= 0}
          reason={Number.isFinite(npvValue) ? "" : text.na}
          formula={`${text.npvNote(pct(rate), cashflows.length)} = ${money(npvValue)}`}
        />
        <Row
          text={text}
          label={text.irr}
          value={pct(irrValue)}
          positive={irrValue >= rate}
          reason={Number.isFinite(irrValue) ? "" : text.irrNone}
          formula={irrFormula}
        />
        <Row
          text={text}
          label={text.annuity}
          value={money(annuityValue)}
          positive={annuityValue >= 0}
          reason={periodsReason}
          formula={`PMT × [1 − (1+r)⁻ⁿ] / r = ${money(payment)} × [1 − (1+${pct(rate)})⁻${periods}] / ${pct(rate)} = ${money(annuityValue)}`}
        />
        <Row
          text={text}
          label={text.growingAnnuity}
          value={money(growingAnnuityValue)}
          positive={growingAnnuityValue >= 0}
          reason={periodsReason}
          formula={`PMT × [1 − ((1+g)/(1+r))ⁿ] / (r−g) = ${money(payment)} × [1 − ((1+${pct(growth)})/(1+${pct(rate)}))^${periods}] / (${pct(rate)} − ${pct(growth)}) = ${money(growingAnnuityValue)}`}
        />
        <Row
          text={text}
          label={text.perpetuity}
          value={money(perpetuityValue)}
          positive={perpetuityValue >= 0}
          reason={rate > 0 ? "" : text.needsPositiveRate}
          formula={`PMT / r = ${money(payment)} / ${pct(rate)} = ${money(perpetuityValue)}`}
        />
        <Row
          text={text}
          label={text.growingPerpetuity}
          value={money(growingPerpetuityValue)}
          positive={growingPerpetuityValue >= 0}
          reason={rate > growth ? "" : text.needsRateAboveGrowth}
          formula={`PMT / (r − g) = ${money(payment)} / (${pct(rate)} − ${pct(growth)}) = ${money(growingPerpetuityValue)}`}
        />
      </div>
    </section>
  );
}
