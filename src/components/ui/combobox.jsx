import * as React from "react";
import { ChevronDown } from "lucide-react";

// A text field with a list of suggestions. The whole list can be opened at any
// time, also after typing: click the field or the arrow, or press arrow down.
// Use it inside <FloatingField>. All other props go to the input.
// onChange gets the new text, not an event.
const Combobox = React.forwardRef(function Combobox(
  { id, options, value, onChange, onBlur, listLabel, ...props },
  ref,
) {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(-1);
  const inputRef = React.useRef(null);
  React.useImperativeHandle(ref, () => inputRef.current);

  const listId = `${id}-list`;

  function show(index = -1) {
    setActive(index);
    setOpen(true);
  }

  function choose(option) {
    onChange(option);
    setOpen(false);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      const start = step === 1 ? 0 : options.length - 1;
      show(
        open && active !== -1
          ? (active + step + options.length) % options.length
          : start,
      );
    } else if (event.key === "Enter" && open && active !== -1) {
      event.preventDefault();
      choose(options[active]);
    } else if (event.key === "Escape" && open) {
      setOpen(false);
    }
  }

  return (
    <>
      <input
        {...props}
        ref={inputRef}
        id={id}
        type="text"
        role="combobox"
        autoComplete="off"
        aria-autocomplete="none"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={
          open && active !== -1 ? `${listId}-${active}` : undefined
        }
        value={value}
        onChange={(event) => {
          setActive(-1);
          onChange(event.target.value);
        }}
        onClick={() => show()}
        onKeyDown={handleKeyDown}
        onBlur={(event) => {
          setOpen(false);
          onBlur?.(event);
        }}
      />
      {/* preventDefault keeps the cursor in the field. */}
      <button
        type="button"
        className="combobox__toggle"
        tabIndex={-1}
        aria-label={listLabel}
        aria-expanded={open}
        aria-controls={listId}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => {
          inputRef.current?.focus();
          if (open) setOpen(false);
          else show();
        }}
      >
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      <ul
        id={listId}
        role="listbox"
        aria-label={listLabel}
        className="combobox__list"
        hidden={!open}
      >
        {options.map((option, index) => (
          <li
            key={option}
            id={`${listId}-${index}`}
            role="option"
            aria-selected={option === value}
            className="combobox__option"
            data-active={index === active || undefined}
            onMouseDown={(event) => event.preventDefault()}
            onMouseEnter={() => setActive(index)}
            onClick={() => choose(option)}
          >
            {option}
          </li>
        ))}
      </ul>
    </>
  );
});

export { Combobox };
