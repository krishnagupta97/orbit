import { useState, useEffect, useMemo } from "react";
import { CalendarDays } from "lucide-react";
import DatePicker from "react-multi-date-picker";
import DateObject from "react-date-object";
import type { CalendarProps, DateRange } from "./type";

function toDateObjectMin(minDate: Date | undefined): DateObject | undefined {
  if (!minDate) return undefined;
  const d = new Date(minDate);
  d.setHours(0, 0, 0, 0);
  return new DateObject(d);
}

function toDateObjectMaxDay(maxDate: Date | undefined): DateObject | undefined {
  if (!maxDate) return undefined;
  const d = new Date(maxDate);
  d.setHours(0, 0, 0, 0);
  return new DateObject(d);
}

export const Calendar = (props: CalendarProps) => {
  const {
    placeholder = "Choose delivery date range",
    disabled = false,
    className = "",
    minDate,
    maxDate,
  } = props;

  const minDateObj = useMemo(() => toDateObjectMin(minDate), [minDate]);
  const maxDateObj = useMemo(() => toDateObjectMaxDay(maxDate), [maxDate]);
  const displayFormat = props.format ?? "MM/DD/YYYY";

  if (props.mode === "single") {
    return (
      <SingleDatePicker
        placeholder={placeholder}
        disabled={disabled}
        className={className}
        minDateObj={minDateObj}
        maxDateObj={maxDateObj}
        hideLeadingIcon={props.hideLeadingIcon}
        editable={props.editable}
        inputVariant={props.inputVariant}
        format={displayFormat}
        value={props.value}
        onChange={props.onChange}
      />
    );
  }

  return (
    <RangeDatePicker
      placeholder={placeholder}
      disabled={disabled}
      className={className}
      minDateObj={minDateObj}
      maxDateObj={maxDateObj}
      hideLeadingIcon={props.hideLeadingIcon}
      inputVariant={props.inputVariant}
      format={displayFormat}
      value={props.value}
      onChange={props.onChange}
    />
  );
};

function SingleDatePicker({
  value,
  onChange,
  placeholder,
  disabled,
  className,
  minDateObj,
  maxDateObj,
  hideLeadingIcon = false,
  editable = true,
  inputVariant = "default",
  format = "MM/DD/YYYY",
}: {
  value?: number | null;
  onChange?: (dateMs: number | null) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  minDateObj?: DateObject;
  maxDateObj?: DateObject;
  hideLeadingIcon?: boolean;
  editable?: boolean;
  inputVariant?: "default" | "embed";
  format?: string;
}) {
  const embed = inputVariant === "embed";
  const [date, setDate] = useState<DateObject | null>(null);

  useEffect(() => {
    if (value === null || value === undefined) {
      setDate(null);
      return;
    }
    setDate(new DateObject(new Date(value)));
  }, [value]);

  const handleChange = (selected: DateObject | null) => {
    setDate(selected);
    if (!onChange) return;
    if (!selected) {
      onChange(null);
      return;
    }
    const startDate = new Date(
      selected.year,
      selected.monthIndex,
      selected.day,
    );
    startDate.setHours(0, 0, 0, 0);
    onChange(startDate.getTime());
  };

  return (
    <div
      className={`relative w-full max-w-full ${embed ? "min-w-0" : "min-w-[240px]"} ${className}`.trim()}
    >
      {!hideLeadingIcon ? (
        <CalendarDays
          className={`pointer-events-none absolute left-3 top-1/2 z-[1] size-[18px] -translate-y-1/2 shrink-0 ${
            disabled ? "text-gray-300" : "text-gray-400"
          }`}
          aria-hidden
        />
      ) : null}
      <DatePicker
        value={date}
        onChange={handleChange}
        format={format}
        placeholder={placeholder}
        disabled={disabled}
        editable={editable}
        arrow={!embed}
        minDate={minDateObj}
        maxDate={maxDateObj}
        portal
        zIndex={10_000}
        containerClassName={`custom-date-picker${embed ? " custom-date-picker--embed-anchor" : ""}`}
        inputClass={`custom-date-input ${hideLeadingIcon ? "" : "custom-date-input--with-icon"}${embed ? " custom-date-input--embed" : ""}`}
      />
    </div>
  );
}

function RangeDatePicker({
  value,
  onChange,
  placeholder,
  disabled,
  className,
  minDateObj,
  maxDateObj,
  hideLeadingIcon = false,
  inputVariant = "default",
  format = "MM/DD/YYYY",
}: {
  value?: DateRange;
  onChange?: (range: DateRange) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  minDateObj?: DateObject;
  maxDateObj?: DateObject;
  hideLeadingIcon?: boolean;
  inputVariant?: "default" | "embed";
  format?: string;
}) {
  const embed = inputVariant === "embed";
  const [dates, setDates] = useState<DateObject[]>([]);

  useEffect(() => {
    if (!value) {
      setDates([]);
      return;
    }

    setDates([new DateObject(value.from), new DateObject(value.to)]);
  }, [value]);

  const handleChange = (selected: DateObject[] | DateObject) => {
    const arr = Array.isArray(selected) ? selected : [selected];
    setDates(arr);

    if (!onChange) return;

    if (arr.length !== 2) {
      onChange(null);
      return;
    }

    const [start, end] = arr;

    const startDate = new Date(start.year, start.monthIndex, start.day);
    startDate.setHours(0, 0, 0, 0);

    const endDate = new Date(end.year, end.monthIndex, end.day);
    endDate.setHours(23, 59, 59, 999);

    onChange({
      from: startDate.getTime(),
      to: endDate.getTime(),
    });
  };

  return (
    <div
      className={`relative w-full max-w-full ${embed ? "min-w-0" : "min-w-0 sm:min-w-[240px]"} ${className}`.trim()}
    >
      {!hideLeadingIcon ? (
        <CalendarDays
          className={`pointer-events-none absolute left-3 top-1/2 z-[1] size-[18px] -translate-y-1/2 shrink-0 ${
            disabled ? "text-gray-300" : "text-gray-400"
          }`}
          aria-hidden
        />
      ) : null}
      <DatePicker
        value={dates}
        onChange={handleChange}
        range
        rangeHover
        format={format}
        placeholder={placeholder}
        disabled={disabled}
        minDate={minDateObj}
        maxDate={maxDateObj}
        dateSeparator="  →  "
        arrow={!embed}
        portal
        zIndex={10_000}
        containerClassName={`custom-date-picker${embed ? " custom-date-picker--embed-anchor" : ""}`}
        inputClass={`custom-date-input ${hideLeadingIcon ? "" : "custom-date-input--with-icon"}${embed ? " custom-date-input--embed" : ""}`}
      />
    </div>
  );
}
