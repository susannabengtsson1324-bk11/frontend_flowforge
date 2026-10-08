import { AlertTriangle } from "lucide-react";

const EVENTS = [
  {
    key: "cashflows",
    label: "Cashflow amounts",
    impact: "Any change to costs or benefits shifts NPV directly.",
  },
  {
    key: "timing",
    label: "Timing of cashflows",
    impact: "Later cashflows discount harder — moving a flow changes PV.",
  },
  {
    key: "rate",
    label: "Discount rate (r)",
    impact: "Higher r shrinks future PV; the single biggest NPV driver.",
  },
  {
    key: "cf0",
    label: "Initial investment (CF₀)",
    impact: "Upfront cost is never discounted — added at face value.",
  },
  {
    key: "risk",
    label: "Risk profile",
    impact: "Higher risk → higher r → lower NPV.",
  },
  {
    key: "growth",
    label: "Growth assumptions",
    impact: "Growing inflows raise PV; r−g narrows the margin.",
  },
  {
    key: "terminal",
    label: "Terminal value",
    impact: "Long-lived projects gain PV = CF / r at the horizon.",
  },
  {
    key: "frequency",
    label: "Compounding frequency",
    impact: "Monthly vs annual changes the per-period rate and NPV.",
  },
];

export default function NpvAlertStrip() {
  return (
    <section
      className="rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 shadow-soft"
      aria-labelledby="npv-sensitivity-title"
    >
      <div className="mb-2 flex items-center gap-2">
        <AlertTriangle
          className="h-3.5 w-3.5 text-[#ff6610]"
          aria-hidden="true"
        />
        <h2
          id="npv-sensitivity-title"
          className="text-mono text-[11px] uppercase tracking-wider text-[#ff6610]"
        >
          NPV Sensitivity — events that move NPV
        </h2>
      </div>

      <ul className="grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-4">
        {EVENTS.map((event) => (
          <li key={event.key} className="flex items-start gap-1.5">
            <span
              className="mt-[5.5px] h-1 w-1 shrink-0 rounded-full"
              style={{ backgroundColor: "var(--muted-color)" }}
              aria-hidden="true"
            />
            <div>
              <span
                className="block text-mono text-[10px] leading-[15px]"
                style={{ color: "var(--text-color)" }}
              >
                {event.label}
              </span>
              <span
                className="block text-mono text-[9px] leading-tight"
                style={{ color: "var(--muted-color)" }}
              >
                {event.impact}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
