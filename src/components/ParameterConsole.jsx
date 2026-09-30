import { fmtPct } from "../lib/finance.js";

const FREQUENCY_OPTIONS = [
  { label: "Monthly", value: 12 },
  { label: "Quarterly", value: 4 },
  { label: "Annual", value: 1 },
  { label: "Continuous", value: Infinity },
];

function Slider({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  accent = "primary",
}) {
  const accentClass = {
    primary: "accent-[hsl(var(--primary))]",
    secondary: "accent-[hsl(var(--secondary))]",
    destructive: "accent-[hsl(var(--destructive))]",
  }[accent];

  const valueColor = {
    primary: "text-primary",
    secondary: "text-secondary",
    destructive: "text-destructive",
  }[accent];

  return (
    <div className="mb-5">
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="text-mono text-[10px] uppercase tracking-wider text-muted-foreground"
        >
          {label}
        </label>
        <span className={`font-mono-data text-sm ${valueColor}`}>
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
        className={`h-1.5 w-full cursor-pointer appearance-none rounded-full bg-surface-raised ${accentClass}`}
      />
    </div>
  );
}

export default function ParameterConsole({ params, setParams }) {
  const updateParams = (patch) => {
    setParams((current) => ({ ...current, ...patch }));
  };

  return (
    <section className="flex h-full min-h-0 flex-col">
      <header className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-3 w-1 rounded-full gradient-bar" />
        <h2 className="text-mono text-[11px] uppercase tracking-wider text-foreground">
          Parameter Console
        </h2>
      </header>

      <div className="scrollbar-thin flex-1 overflow-y-auto px-4 py-4">
        <Slider
          id="discount-rate"
          label="Discount Rate (r)"
          value={params.discountRate}
          min={0}
          max={0.25}
          step={0.001}
          onChange={(value) => updateParams({ discountRate: value })}
          format={fmtPct}
        />

        <Slider
          id="tax-rate"
          label="Tax Rate (t)"
          value={params.taxRate}
          min={0}
          max={0.5}
          step={0.005}
          onChange={(value) => updateParams({ taxRate: value })}
          format={fmtPct}
          accent="destructive"
        />

        <Slider
          id="inflation-adjustment"
          label="Inflation Adjustment"
          value={params.inflation}
          min={0}
          max={0.1}
          step={0.001}
          onChange={(value) => updateParams({ inflation: value })}
          format={fmtPct}
          accent="secondary"
        />

        <Slider
          id="risk-premium"
          label="Risk Premium"
          value={params.riskPremium}
          min={0}
          max={0.1}
          step={0.001}
          onChange={(value) => updateParams({ riskPremium: value })}
          format={fmtPct}
          accent="destructive"
        />

        <fieldset className="mt-6">
          <legend className="mb-2 block text-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Non-Annual Frequency
          </legend>

          <div className="grid grid-cols-2 gap-1.5">
            {FREQUENCY_OPTIONS.map((option) => {
              const active = params.frequency === option.value;

              return (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    updateParams({
                      frequency: option.value,
                      compounding:
                        option.value === Infinity ? "continuous" : "discrete",
                    })
                  }
                  className={`rounded-lg border px-2 py-2 text-mono text-[11px] transition-colors ${
                    active
                      ? "border-primary/50 bg-primary/10 text-primary shadow-glow-purple"
                      : "border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {option.label.toUpperCase()}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-6 space-y-1 border-t border-border pt-4 text-mono text-[10px] leading-relaxed text-muted-foreground">
          <div className="flex justify-between gap-3 py-1">
            <span>Real rate (r − inflation)</span>
            <span className="text-foreground">
              {fmtPct(params.discountRate - params.inflation, 3)}
            </span>
          </div>

          <div className="flex justify-between gap-3 py-1">
            <span>After-tax rate</span>
            <span className="text-foreground">
              {fmtPct(params.discountRate * (1 - params.taxRate), 3)}
            </span>
          </div>

          <div className="flex justify-between gap-3 py-1">
            <span>Opportunity cost (Rf + rp)</span>
            <span className="text-foreground">
              {fmtPct(params.discountRate + params.riskPremium, 3)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}