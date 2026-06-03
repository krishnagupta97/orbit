import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "../../../../components/Calendar";
import type { LeadDatePickerPillProps } from "../type";

export const LeadDatePickerPill = ({
  mode,
  fromMs,
  toMs,
  onChange,
}: LeadDatePickerPillProps) => (
  <div
    className="flex h-[38px] cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-900 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
    role="group"
    onClick={(ev) => {
      const input = ev.currentTarget.querySelector<HTMLInputElement>("input");
      if (input && ev.target !== input) {
        input.focus();
        input.click();
      }
    }}
  >
    <CalendarIcon
      className="h-4 w-4 shrink-0 text-slate-400 pointer-events-none"
      aria-hidden
    />
    <span className="shrink-0 text-slate-600 pointer-events-none">
      {mode === "single" ? "Date" : "Range"}
    </span>
    <div className={mode === "range" ? "w-[205px]" : "w-[100px]"}>
      {mode === "single" ? (
        <Calendar
          mode="single"
          format="DD-MM-YYYY"
          hideLeadingIcon
          inputVariant="embed"
          editable={false}
          value={fromMs}
          onChange={(ms) => {
            if (ms == null) return;
            onChange(ms, ms);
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
          value={{ from: fromMs, to: toMs }}
          onChange={(range) => {
            if (!range) return;
            onChange(range.from, range.to);
          }}
          placeholder="Select range"
          className="shrink-0 leading-none"
        />
      )}
    </div>
  </div>
);
