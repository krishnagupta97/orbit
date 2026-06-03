import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "../../../components/Calendar";
import type { DatePickerPillProps } from "../types";

export function DatePickerPill({
  mode,
  fromMs,
  toMs,
  maxDate,
  leadingIcon,
  label,
  onChange,
}: DatePickerPillProps) {
  const getStartOfDayMs = (dateMs: number) => {
    const date = new Date(dateMs);
    date.setHours(0, 0, 0, 0);
    return date.getTime();
  };

  return (
    <div
      className="flex h-11 cursor-pointer items-center gap-2 rounded-full border border-gray-200 bg-white px-4 text-base font-semibold text-gray-900 shadow-sm transition hover:bg-gray-50"
      role="group"
      onClick={(ev) => {
        const input = ev.currentTarget.querySelector<HTMLInputElement>("input");
        if (input && ev.target !== input) {
          input.focus();
          input.click();
        }
      }}
    >
      {leadingIcon ?? (
        <CalendarIcon
          className="h-4 w-4 shrink-0 text-blue-600 pointer-events-none"
          aria-hidden
        />
      )}
      {label ? (
        <span className="shrink-0 text-gray-600 pointer-events-none">
          {label}
        </span>
      ) : null}
      <div className={mode === "range" ? "w-[205px]" : "w-[100px]"}>
        {mode === "single" ? (
          <Calendar
            mode="single"
            format="DD-MM-YYYY"
            hideLeadingIcon
            inputVariant="embed"
            editable={false}
            maxDate={maxDate}
            value={fromMs}
            onChange={(ms) => {
              if (ms == null) return;
              const selectedDateMs = getStartOfDayMs(ms);
              onChange(selectedDateMs, selectedDateMs);
            }}
            placeholder="Select date"
            className="shrink-0 leading-none"
          />
        ) : (
          <Calendar
            mode="range"
            format="DD-MM-YYYY"
            hideLeadingIcon
            inputVariant="embed"
            maxDate={maxDate}
            value={{ from: fromMs, to: toMs }}
            onChange={(r) => {
              if (!r) return;
              onChange(getStartOfDayMs(r.from), getStartOfDayMs(r.to));
            }}
            placeholder="Select range"
            className="shrink-0 leading-none"
          />
        )}
      </div>
    </div>
  );
}
