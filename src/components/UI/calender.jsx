import { DayPicker } from "react-day-picker";

function Calendar({
  className,
  showOutsideDays = true,
  ...props
}) {
  return (
    <DayPicker
      className={className}
      showOutsideDays={showOutsideDays}
      {...props}
    />
  );
}

export { Calendar };