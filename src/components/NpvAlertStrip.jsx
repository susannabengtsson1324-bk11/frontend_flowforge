import { useState } from "react";
import { Info } from "lucide-react";

const EVENTS = [
  {
    key: "cashflows",
    label: "Cashflow amounts",
    impact: "Any change to costs or benefits shifts NPV directly.",
  },
  {
    key: "timing",
    label: "Timing of cashflows",
    impact: "Later cashflows discount harder, so moving a flow changes PV.",
  },
  {
    key: "rate",
    label: "Discount rate (r)",
    impact: "Higher r shrinks future PV; the single biggest NPV driver.",
  },
  {
    key: "cf0",
    label: "Initial investment (CF₀)",
    impact: "Upfront cost is never discounted, so it is added at face value.",
  },
  {
    key: "risk",
    label: "Risk profile",
    impact: "Higher risk means a higher r and a lower NPV.",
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

const isDesktop = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 768px)").matches;

export default function NpvAlertStrip() {
  const [open, setOpen] = useState(isDesktop);

  return (
    <details
      className="npv-strip"
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary className="npv-strip__summary">
        <Info className="npv-strip__icon" aria-hidden="true" />
        <span className="npv-strip__title">What moves NPV</span>
        <span className="npv-strip__hint" aria-hidden="true">
          {open ? "Hide" : "Show"}
        </span>
      </summary>

      <ul className="npv-strip__list">
        {EVENTS.map((event) => (
          <li key={event.key} className="npv-strip__item">
            <span className="npv-strip__label">{event.label}</span>
            <span className="npv-strip__impact">{event.impact}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}
