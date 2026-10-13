import { useEffect, useState } from "react";

// `locale` is the app language ("en" or "sv"). It is used both for the date
// formatting and to pick the texts below, so App.jsx does not need a change.
const TEXT = {
  en: {
    group: "Choose a period",
    previous: "Previous month",
    next: "Next month",
    start: "start of period",
    end: "end of period",
    inPeriod: "in period",
    today: "today",
    clear: "Clear",
  },
  sv: {
    group: "Välj en period",
    previous: "Föregående månad",
    next: "Nästa månad",
    start: "periodens start",
    end: "periodens slut",
    inPeriod: "i perioden",
    today: "idag",
    clear: "Rensa",
  },
};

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
  const text = TEXT[locale] ?? TEXT.en;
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
    if (isSameDay(day, range.start)) state = `, ${text.start}`;
    else if (isSameDay(day, range.end)) state = `, ${text.end}`;
    else if (inRange) state = `, ${text.inPeriod}`;
    return `${label}${isSameDay(day, today) ? `, ${text.today}` : ""}${state}`;
  };

  return (
    <div className="sidebar-calendar" role="group" aria-label={text.group}>
      <div className="sidebar-calendar__header">
        <button
          type="button"
          className="sidebar-calendar__nav"
          aria-label={text.previous}
          onClick={() => changeMonth(-1)}
        >
          <span aria-hidden="true">‹</span>
        </button>
        {/* Announced politely when the month changes. */}
        <span className="sidebar-calendar__title" aria-live="polite">
          {monthLabel}
        </span>
        <button
          type="button"
          className="sidebar-calendar__nav"
          aria-label={text.next}
          onClick={() => changeMonth(1)}
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <div className="sidebar-calendar__grid">
        {weekdays.map((weekday) => (
          <span key={weekday.long} className="sidebar-calendar__weekday">
            {/* abbr + title gives the full name; aria-label on abbr is not needed. */}
            <abbr title={weekday.long}>{weekday.short}</abbr>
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
              className={`sidebar-calendar__day${selected ? " sidebar-calendar__day--selected" : ""}${
                inRange ? " sidebar-calendar__day--range" : ""
              }${isSameDay(day, located) ? " sidebar-calendar__day--located" : ""}${
                isSameDay(day, today) ? " sidebar-calendar__day--today" : ""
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
        <div className="sidebar-calendar__footer">
          <p className="sidebar-calendar__summary">
            {range.start.toLocaleDateString(locale)}
            {range.end ? ` – ${range.end.toLocaleDateString(locale)}` : ""}
          </p>
          <button
            type="button"
            className="sidebar-calendar__clear"
            onClick={() => onChange?.({ start: null, end: null })}
          >
            {text.clear}
          </button>
        </div>
      )}
    </div>
  );
}

export default SidebarCalendar;
