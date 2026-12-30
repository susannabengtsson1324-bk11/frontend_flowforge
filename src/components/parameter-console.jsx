import { fmtPct } from "../lib/finance.js";
import { FieldHint } from "./ui/form.jsx";
import { ToggleGroup, ToggleGroupItem } from "./ui/toggle-group.jsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip.jsx";

const TEXT = {
  en: {
    title: "Parameter console",
    about: (label) => `About ${label}`,
    discountRate: "Discount rate (r)",
    discountRateHint:
      "The return you could get elsewhere, for example in a fund or a savings account. Future money is converted to today's value at this rate.",
    taxRate: "Tax rate (t)",
    taxRateHint:
      "The share of returns paid in tax, used for the after-tax rate.",
    inflation: "Inflation adjustment",
    inflationHint:
      "Expected yearly price growth, used to work out the real rate.",
    riskPremium: "Risk premium",
    discountRateShort: "Turns future money into today's value.",
    taxRateShort: "Share of your return paid in tax.",
    inflationShort: "How fast prices rise each year.",
    riskPremiumShort: "Extra return for taking on risk.",
    riskPremiumHint:
      "The extra return you should demand because the investment is less certain than a savings account.",
    frequencyLegend: "Compounding frequency",
    frequencyLabel: "Compounding frequency",
    frequencies: {
      12: "Monthly",
      4: "Quarterly",
      1: "Annual",
      Infinity: "Continuous",
    },
    real: "Real rate",
    realDetail: "(1 + r) / (1 + inflation) − 1",
    afterTax: "After-tax rate",
    afterTaxDetail: "r × (1 − t)",
    withPremium: "Rate plus risk premium",
    withPremiumDetail: "r + premium; use only if r excludes risk",
  },
  sv: {
    title: "Parameterkonsol",
    about: (label) => `Om ${label}`,
    discountRate: "Diskonteringsränta (r)",
    discountRateHint:
      "Den avkastning du kunde ha fått någon annanstans, till exempel i en fond eller på ett sparkonto. Framtida pengar räknas om till dagens värde med den räntan.",
    taxRate: "Skattesats (t)",
    taxRateHint:
      "Andelen av avkastningen som betalas i skatt, används för räntan efter skatt.",
    inflation: "Inflationsjustering",
    inflationHint:
      "Förväntad årlig prisökning, används för att beräkna realräntan.",
    riskPremium: "Riskpremie",
    discountRateShort: "Gör framtida pengar till dagens värde.",
    taxRateShort: "Andel av avkastningen som blir skatt.",
    inflationShort: "Hur snabbt priserna stiger per år.",
    riskPremiumShort: "Extra avkastning för att ta risk.",
    riskPremiumHint:
      "Den extra avkastning du bör kräva för att investeringen är osäkrare än ett sparkonto.",
    frequencyLegend: "Kapitaliseringsfrekvens", // was "Annan frekvens än årlig"
    frequencyLabel: "Kapitaliseringsfrekvens",
    frequencies: {
      12: "Månadsvis",
      4: "Kvartalsvis",
      1: "Årsvis",
      Infinity: "Kontinuerlig",
    },
    real: "Realränta",
    realDetail: "(1 + r) / (1 + inflation) − 1",
    afterTax: "Ränta efter skatt",
    afterTaxDetail: "r × (1 − t)",
    withPremium: "Ränta plus riskpremie",
    withPremiumDetail: "r + premie; använd bara om r inte inkluderar risk",
  },
};

const FREQUENCY_VALUES = [12, 4, 1, Infinity];

function Slider({
  id,
  label,
  shortHint,
  hint,
  aboutLabel,
  value,
  min,
  max,
  step,
  onChange,
  format,
  tone = "orange",
}) {
  return (
    <div
      className={`hint-field parameter-console__slider parameter-console__slider--${tone}`}
    >
      <div className="parameter-console__slider-head">
        <label htmlFor={id} className="parameter-console__label">
          {label}
        </label>
        {hint && (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                aria-label={aboutLabel}
                className="parameter-console__hint"
              >
                ?
              </button>
            </TooltipTrigger>
            <TooltipContent>{hint}</TooltipContent>
          </Tooltip>
        )}
        <span className="parameter-console__value">{format(value)}</span>
      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={format(value)}
        aria-describedby={`${id}-hint`}
        onChange={(event) => onChange(Number(event.target.value))}
        className="thin-range w-full cursor-pointer appearance-none bg-transparent"
      />
      <FieldHint id={`${id}-hint`}>{shortHint}</FieldHint>
    </div>
  );
}

export default function ParameterConsole({
  params,
  setParams,
  language = "en",
}) {
  const t = TEXT[language] ?? TEXT.en;

  const updateParams = (patch) => {
    setParams((current) => ({ ...current, ...patch }));
  };

  const derived = [
    {
      key: "real",
      label: t.real,
      detail: t.realDetail,
      value: (1 + params.discountRate) / (1 + params.inflation) - 1,
    },
    {
      key: "after-tax",
      label: t.afterTax,
      detail: t.afterTaxDetail,
      value: params.discountRate * (1 - params.taxRate),
    },
    {
      key: "with-premium",
      label: t.withPremium,
      detail: t.withPremiumDetail,
      value: params.discountRate + params.riskPremium,
    },
  ];

  return (
    <section
      className="parameter-console"
      aria-labelledby="parameter-console-title"
    >
      <header className="parameter-console__header">
        <span className="parameter-console__bar" aria-hidden="true" />
        <h4 id="parameter-console-title" className="parameter-console__title">
          {t.title}
        </h4>
      </header>

      <div className="parameter-console__body">
        <div className="parameter-console__sliders">
          <Slider
            id="discount-rate"
            label={t.discountRate}
            aboutLabel={t.about(t.discountRate)}
            shortHint={t.discountRateShort}
            hint={t.discountRateHint}
            value={params.discountRate}
            min={0}
            max={0.25}
            step={0.001}
            onChange={(value) => updateParams({ discountRate: value })}
            format={fmtPct}
            tone="orange"
          />

          <Slider
            id="tax-rate"
            label={t.taxRate}
            aboutLabel={t.about(t.taxRate)}
            shortHint={t.taxRateShort}
            hint={t.taxRateHint}
            value={params.taxRate}
            min={0}
            max={0.5}
            step={0.005}
            onChange={(value) => updateParams({ taxRate: value })}
            format={fmtPct}
            tone="green"
          />

          <Slider
            id="inflation-adjustment"
            label={t.inflation}
            aboutLabel={t.about(t.inflation)}
            shortHint={t.inflationShort}
            hint={t.inflationHint}
            value={params.inflation}
            min={0}
            max={0.1}
            step={0.001}
            onChange={(value) => updateParams({ inflation: value })}
            format={fmtPct}
            tone="white"
          />

          <Slider
            id="risk-premium"
            label={t.riskPremium}
            aboutLabel={t.about(t.riskPremium)}
            shortHint={t.riskPremiumShort}
            hint={t.riskPremiumHint}
            value={params.riskPremium}
            min={0}
            max={0.1}
            step={0.001}
            onChange={(value) => updateParams({ riskPremium: value })}
            format={fmtPct}
            tone="orange"
          />
        </div>

        <fieldset className="parameter-console__fieldset">
          <legend className="parameter-console__label">
            {t.frequencyLegend}
          </legend>

          <ToggleGroup
            variant="outline"
            aria-label={t.frequencyLabel}
            className="parameter-console__frequency"
            value={String(params.frequency)}
            onValueChange={(next) => {
              if (!next) return;
              const frequency = Number(next);
              updateParams({
                frequency,
                compounding: frequency === Infinity ? "continuous" : "discrete",
              });
            }}
          >
            {FREQUENCY_VALUES.map((value) => (
              <ToggleGroupItem
                key={String(value)}
                value={String(value)}
                className="utility-rail__scenario"
              >
                {t.frequencies[value]}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </fieldset>

        <dl className="parameter-console__derived">
          {derived.map((row) => (
            <div key={row.key} className="parameter-console__derived-row">
              <dt>
                {row.label}
                <span className="parameter-console__derived-detail">
                  {row.detail}
                </span>
              </dt>
              <dd>{fmtPct(row.value, 3)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
