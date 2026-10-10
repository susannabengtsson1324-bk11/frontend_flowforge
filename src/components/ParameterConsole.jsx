import { fmtPct } from "../lib/finance.js";
import { ToggleGroup, ToggleGroupItem } from "./UI/togglegroup.jsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "./UI/tooltip.jsx";

const FREQUENCY_OPTIONS = [
  { label: "Monthly", value: 12 },
  { label: "Quarterly", value: 4 },
  { label: "Annual", value: 1 },
  { label: "Continuous", value: Infinity },
];

function Slider({
  id,
  label,
  hint,
  value,
  min,
  max,
  step,
  onChange,
  format,
  color = "#ff6610",
}) {
  return (
    <div className="pc__slider">
      <div className="pc__slider-head">
        <label htmlFor={id} className="pc__label">
          {label}
        </label>
        {hint && (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                aria-label={`About ${label}`}
                className="pc__hint"
              >
                ?
              </button>
            </TooltipTrigger>
            <TooltipContent>{hint}</TooltipContent>
          </Tooltip>
        )}
        <span className="pc__value" style={{ color }}>
          {format(value)}
        </span>
      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={format(value)}
        onChange={(event) => onChange(Number(event.target.value))}
        className="thin-range w-full cursor-pointer appearance-none bg-transparent"
        style={{ "--range-color": color }}
      />
    </div>
  );
}

export default function ParameterConsole({ params, setParams }) {
  const updateParams = (patch) => {
    setParams((current) => ({ ...current, ...patch }));
  };

  const derived = [
    {
      key: "real",
      label: "Real rate",
      detail: "(1 + r) / (1 + inflation) − 1",
      value: (1 + params.discountRate) / (1 + params.inflation) - 1,
    },
    {
      key: "after-tax",
      label: "After-tax rate",
      detail: "r × (1 − t)",
      value: params.discountRate * (1 - params.taxRate),
    },
    {
      key: "with-premium",
      label: "Rate plus risk premium",
      detail: "r + premium; use only if r excludes risk",
      value: params.discountRate + params.riskPremium,
    },
  ];

  return (
    <section className="pc" aria-labelledby="pc-title">
      <header className="pc__header">
        <span className="pc__bar" aria-hidden="true" />
        <h2 id="pc-title" className="pc__title">
          Parameter Console
        </h2>
      </header>

      <div className="pc__body">
        <div className="pc__sliders">
          <Slider
            id="discount-rate"
            label="Discount Rate (r)"
            hint="The yearly rate used to discount future cash flows to today's value."
            value={params.discountRate}
            min={0}
            max={0.25}
            step={0.001}
            onChange={(value) => updateParams({ discountRate: value })}
            format={fmtPct}
            color="#ff6610"
          />

          <Slider
            id="tax-rate"
            label="Tax Rate (t)"
            hint="The share of returns paid in tax, used for the after-tax rate."
            value={params.taxRate}
            min={0}
            max={0.5}
            step={0.005}
            onChange={(value) => updateParams({ taxRate: value })}
            format={fmtPct}
            color="#66ff10"
          />

          <Slider
            id="inflation-adjustment"
            label="Inflation Adjustment"
            hint="Expected yearly price growth, used to work out the real rate."
            value={params.inflation}
            min={0}
            max={0.1}
            step={0.001}
            onChange={(value) => updateParams({ inflation: value })}
            format={fmtPct}
            color="#ffffff"
          />

          <Slider
            id="risk-premium"
            label="Risk Premium"
            hint="Extra return demanded above the risk-free rate for taking on risk."
            value={params.riskPremium}
            min={0}
            max={0.1}
            step={0.001}
            onChange={(value) => updateParams({ riskPremium: value })}
            format={fmtPct}
            color="#ff6610"
          />
        </div>

        <fieldset className="pc__fieldset">
          <legend className="pc__label">Non-Annual Frequency</legend>

          <ToggleGroup
            variant="outline"
            aria-label="Compounding frequency"
            className="pc__frequency"
            value={String(params.frequency)}
            onValueChange={(next) => {
              if (!next) return;
              const frequency = Number(next);
              updateParams({
                frequency,
                compounding:
                  frequency === Infinity ? "continuous" : "discrete",
              });
            }}
          >
            {FREQUENCY_OPTIONS.map((option) => (
              <ToggleGroupItem
                key={option.label}
                value={String(option.value)}
                className="utility-rail__scenario"
              >
                {option.label.toUpperCase()}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </fieldset>

        <dl className="pc__derived">
          {derived.map((row) => (
            <div key={row.key} className="pc__derived-row">
              <dt>
                {row.label}
                <span className="pc__derived-detail">{row.detail}</span>
              </dt>
              <dd>{fmtPct(row.value, 3)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
