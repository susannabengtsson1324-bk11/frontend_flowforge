import { useState } from "react";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const startOfDay = (date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const isSameDay = (a, b) => Boolean(a && b) && a.getTime() === b.getTime();

function SidebarCalendar({ range = { start: null, end: null }, onChange }) {
  const [viewDate, setViewDate] = useState(() => startOfDay(new Date()));

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const monthLabel = viewDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  // Monday-first offset for the first day of the month
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from(
      { length: daysInMonth },
      (_, index) => new Date(year, month, index + 1),
    ),
  ];

  const changeMonth = (offset) =>
    setViewDate(new Date(year, month + offset, 1));

  const handleSelect = (day) => {
    const { start, end } = range;

    // Start a new range, or restart if a full range already exists
    if (!start || (start && end)) {
      onChange?.({ start: day, end: null });
      return;
    }

    // Second click: order the dates correctly
    if (day < start) {
      onChange?.({ start: day, end: start });
    } else {
      onChange?.({ start, end: day });
    }
  };

  const isInRange = (day) =>
    range.start && range.end && day > range.start && day < range.end;

  return (
    <div className="sb-cal" role="group" aria-label="Choose a period">
      <div className="sb-cal__header">
        <button
          type="button"
          className="sb-cal__nav"
          aria-label="Previous month"
          onClick={() => changeMonth(-1)}
        >
          ‹
        </button>
        <span className="sb-cal__title" aria-live="polite">
          {monthLabel}
        </span>
        <button
          type="button"
          className="sb-cal__nav"
          aria-label="Next month"
          onClick={() => changeMonth(1)}
        >
          ›
        </button>
      </div>

      <div className="sb-cal__grid">
        {WEEKDAYS.map((weekday) => (
          <span key={weekday} className="sb-cal__weekday">
            {weekday}
          </span>
        ))}

        {cells.map((day, index) => {
          if (!day) return <span key={`empty-${index}`} />;

          const selected =
            isSameDay(day, range.start) || isSameDay(day, range.end);

          return (
            <button
              key={day.toISOString()}
              type="button"
              className={`sb-cal__day${selected ? " sb-cal__day--selected" : ""}${
                isInRange(day) ? " sb-cal__day--range" : ""
              }`}
              aria-pressed={selected}
              onClick={() => handleSelect(day)}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>

      {range.start && (
        <p className="sb-cal__summary">
          {range.start.toLocaleDateString()}
          {range.end ? ` – ${range.end.toLocaleDateString()}` : ""}
        </p>
      )}
    </div>
  );
}

export default SidebarCalendar;