import { fmtPct } from "../lib/finance.js";
import { ToggleGroup, ToggleGroupItem } from "./UI/togglegroup.jsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "./UI/tooltip.jsx";

const FREQUENCY_OPTIONS = [
  { label: "Monthly", value: 12 },
  { label: "Quarterly", value: 4 },
  { label: "Annual", value: 1 },
  { label: "Continuous", value: Infinity },
];

const FREDOKA = { fontFamily: "'Fredoka', sans-serif" };
const HANKEN = { fontFamily: "'Hanken Grotesk', sans-serif" };
const LITERATA = { fontFamily: "'Literata', serif" };
const MUTED = "var(--muted-color, rgb(255 255 255 / 70%))";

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
    <div className="mb-5">
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="text-[10px] uppercase tracking-wider"
          style={{ ...FREDOKA, color: MUTED }}
        >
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
        <span
          className="font-mono-data ml-auto text-sm"
          style={{ ...LITERATA, color }}
        >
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

  return (
    <section className="flex flex-col">
      <header className="px-4 py-3 border-b border-border flex items-center gap-2">
        <span
          className="w-1 h-3 rounded-full"
          style={{ background: "linear-gradient(to bottom, #66ff10, #ff6610)" }}
        />
        <h2
          className="text-[11px] uppercase tracking-wider text-foreground"
          style={FREDOKA}
        >
          Parameter Console
        </h2>
      </header>

      <div className="px-4 py-4">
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

        <fieldset className="mt-6">
          <legend
            id="frequency-label"
            className="block mb-2 text-[10px] uppercase tracking-wider"
            style={{ ...HANKEN, color: MUTED }}
          >
            Non-Annual Frequency
          </legend>

          <ToggleGroup
            variant="outline"
            aria-labelledby="frequency-label"
            className="pc__frequency"
            value={String(params.frequency)}
            onValueChange={(next) => {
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
                style={FREDOKA}
              >
                {option.label.toUpperCase()}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </fieldset>

        <div
          className="mt-6 rounded-t-lg border-t px-3 pt-4 text-[10px] leading-relaxed space-y-1"
          style={{ borderTopColor: MUTED }}
        >
          {[
            ["Real rate (r − infl)", params.discountRate - params.inflation],
            ["After-tax rate", params.discountRate * (1 - params.taxRate)],
            ["Opp. cost (Rf+rp)", params.discountRate + params.riskPremium],
          ].map(([text, number]) => (
            <div key={text} className="flex justify-between gap-3 py-1">
              <span className="text-white" style={FREDOKA}>
                {text}
              </span>
              <span style={{ ...LITERATA, color: MUTED }}>
                {fmtPct(number, 3)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
