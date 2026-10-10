import { useState } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "./UI/tooltip.jsx";

// Local state that starts from `source` and resets whenever `source` changes.
export function useSyncedState(source) {
  const [value, setValue] = useState(source);
  const [lastSource, setLastSource] = useState(source);

  if (lastSource !== source) {
    setLastSource(source);
    setValue(source);
  }

  return [value, setValue];
}

export function Field({
  id,
  label,
  value,
  onChange,
  step = 1,
  min = 0,
  integer = false,
}) {
  return (
    <label htmlFor={id} className="cs__field">
      <span className="cs__label">{label}</span>

      <input
        id={id}
        name={id}
        type="number"
        inputMode="decimal"
        value={value}
        min={min}
        step={step}
        onChange={(event) => {
          const next = Number(event.target.value);
          const safe = Number.isFinite(next) ? Math.max(min, next) : min;
          onChange(integer ? Math.floor(safe) : safe);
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
            aria-label={`About ${label}`}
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
