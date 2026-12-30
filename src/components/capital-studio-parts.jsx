import { useState } from "react";
import { FieldHint } from "./ui/form.jsx";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip.jsx";

const TERM_TEXT = {
  en: {
    ask: (name) => `What does ${name} mean?`,
    fallback: "this term",
  },
  sv: {
    ask: (name) => `Vad betyder ${name}?`,
    fallback: "den här termen",
  },
};

export function Field({
  id,
  label,
  hint,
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
    <div className="capital-studio__field hint-field">
      <label htmlFor={id} className="capital-studio__label">
        {label}
      </label>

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
          if (
            draft !== null &&
            (draft === "" || !Number.isFinite(Number(draft)))
          ) {
            onChange(clamp(min));
          }
          setDraft(null);
        }}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="capital-studio__input"
      />
      {hint && <FieldHint id={`${id}-hint`}>{hint}</FieldHint>}
    </div>
  );
}

// Shows a decimal rate (0.07) as a percentage (7) and stores it as a decimal.
export function PercentField({ id, label, hint, value, onChange }) {
  return (
    <Field
      id={id}
      label={label}
      hint={hint}
      value={Number((value * 100).toFixed(4))}
      onChange={(percent) => onChange(percent / 100)}
      step={0.1}
      max={100}
    />
  );
}

export function Term({ label, hint, name, language = "en" }) {
  const text = TERM_TEXT[language] ?? TERM_TEXT.en;
  const termName = name ?? (typeof label === "string" ? label : text.fallback);

  return (
    <>
      {label}
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            aria-label={text.ask(termName)}
            className="capital-studio__term"
          >
            ?
          </button>
        </TooltipTrigger>
        <TooltipContent>{hint}</TooltipContent>
      </Tooltip>
    </>
  );
}
