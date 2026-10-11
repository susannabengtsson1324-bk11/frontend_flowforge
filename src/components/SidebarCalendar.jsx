import { useEffect, useState } from "react";

const startOfDay = (date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

const isSameDay = (a, b) => Boolean(a && b) && a.getTime() === b.getTime();

const dayKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;

function SidebarCalendar({
  range = { start: null, end: null },
  onChange,
  locale = "en",
  focusDate = null,
}) {
  const [viewDate, setViewDate] = useState(() => startOfDay(new Date()));
  const today = startOfDay(new Date());

  useEffect(() => {
    if (focusDate) setViewDate(startOfDay(focusDate));
  }, [focusDate?.getTime()]);

  const located = focusDate ? startOfDay(focusDate) : null;

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const monthLabel = viewDate.toLocaleDateString(locale, {
    month: "long",
    year: "numeric",
  });

  // 2024-01-01 is a Monday, so these are Monday-first weekday names.
  const weekdays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(2024, 0, 1 + index);
    return {
      short: date.toLocaleDateString(locale, { weekday: "short" }).slice(0, 2),
      long: date.toLocaleDateString(locale, { weekday: "long" }),
    };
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

  const describeDay = (day, inRange) => {
    const label = day.toLocaleDateString(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    let state = "";
    if (isSameDay(day, range.start)) state = ", start of period";
    else if (isSameDay(day, range.end)) state = ", end of period";
    else if (inRange) state = ", in period";
    return `${label}${isSameDay(day, today) ? ", today" : ""}${state}`;
  };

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
        {weekdays.map((weekday) => (
          <span key={weekday.long} className="sb-cal__weekday">
            <abbr title={weekday.long} aria-label={weekday.long}>
              {weekday.short}
            </abbr>
          </span>
        ))}

        {cells.map((day, index) => {
          if (!day) return <span key={`empty-${index}`} />;

          const selected =
            isSameDay(day, range.start) || isSameDay(day, range.end);
          const inRange = isInRange(day);

          return (
            <button
              key={dayKey(day)}
              type="button"
              className={`sb-cal__day${selected ? " sb-cal__day--selected" : ""}${
                inRange ? " sb-cal__day--range" : ""
              }${isSameDay(day, located) ? " sb-cal__day--located" : ""}${
                isSameDay(day, today) ? " sb-cal__day--today" : ""
              }`}
              aria-pressed={selected || Boolean(inRange)}
              aria-current={isSameDay(day, today) ? "date" : undefined}
              aria-label={describeDay(day, inRange)}
              onClick={() => handleSelect(day)}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>

      {range.start && (
        <div className="sb-cal__footer">
          <p className="sb-cal__summary">
            {range.start.toLocaleDateString(locale)}
            {range.end ? ` – ${range.end.toLocaleDateString(locale)}` : ""}
          </p>
          <button
            type="button"
            className="sb-cal__clear"
            onClick={() => onChange?.({ start: null, end: null })}
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}

export default SidebarCalendar;
