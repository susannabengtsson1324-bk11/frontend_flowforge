import { useState } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "./UI/tooltip.jsx";

export function Field({
  id,
  label,
  value,
  onChange,
  step = 1,
  min = 0,
  max = Infinity,
  integer = false,
}) {
  // While typing, keep the raw text so "7." or an empty box isn't rewritten.
  const [draft, setDraft] = useState(null);

  const clamp = (number) => {
    const bounded = Math.min(max, Math.max(min, number));
    return integer ? Math.floor(bounded) : bounded;
  };

  return (
    <label htmlFor={id} className="cs__field">
      <span className="cs__label">{label}</span>

      <input
        id={id}
        name={id}
        type="number"
        inputMode="decimal"
        value={draft ?? value}
        min={min}
        max={Number.isFinite(max) ? max : undefined}
        step={step}
        onChange={(event) => {
          const raw = event.target.value;
          setDraft(raw);

          const next = Number(raw);
          if (raw !== "" && Number.isFinite(next)) onChange(clamp(next));
        }}
        onBlur={() => {
          if (draft !== null && (draft === "" || !Number.isFinite(Number(draft)))) {
            onChange(clamp(min));
          }
          setDraft(null);
        }}
        className="cs__input"
      />
    </label>
  );
}

// Shows a decimal rate (0.07) as a percentage (7) and stores it as a decimal.
export function PercentField({ id, label, value, onChange }) {
  return (
    <Field
      id={id}
      label={label}
      value={Number((value * 100).toFixed(4))}
      onChange={(percent) => onChange(percent / 100)}
      step={0.1}
      max={100}
    />
  );
}

export function Term({ label, hint }) {
  return (
    <>
      {label}
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            aria-label="What is this?"
            className="cs__term"
          >
            ?
          </button>
        </TooltipTrigger>
        <TooltipContent>{hint}</TooltipContent>
      </Tooltip>
    </>
  );
}
