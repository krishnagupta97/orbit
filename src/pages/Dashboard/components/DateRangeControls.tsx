import { ArrowLeftRight, GitCompare } from "lucide-react";
import { useMemo } from "react";
import type { DashboardDateState, DateMode } from "../types";
import { DatePickerPill } from "./DatePickerPill";

export function ModeToggle({
  mode,
  onChange,
}: {
  mode: DateMode;
  onChange: (next: DateMode) => void;
}) {
  const options: Array<{ value: DateMode; label: string }> = [
    { value: "single", label: "Date" },
    { value: "range", label: "Range" },
  ];
  return (
    <div
      className="inline-flex h-11 items-center rounded-full border border-gray-200 bg-white p-1 shadow-sm"
      role="tablist"
      aria-label="Date selection mode"
    >
      {options.map((opt) => {
        const active = opt.value === mode;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`h-full cursor-pointer rounded-full px-4 text-sm font-semibold transition ${
              active
                ? "bg-blue-600 text-white shadow"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function CompareToggle({
  enabled,
  onChange,
}: {
  enabled: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      aria-pressed={enabled}
      className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold shadow-sm transition ${
        enabled
          ? "border-blue-200 bg-blue-50 text-blue-700"
          : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
      }`}
    >
      <GitCompare className="h-4 w-4" strokeWidth={2} />
      Compare
      <span
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition ${
          enabled ? "bg-blue-600" : "bg-gray-300"
        }`}
        aria-hidden
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
            enabled ? "translate-x-4" : "translate-x-0.5"
          }`}
        />
      </span>
    </button>
  );
}

export function CurrentDatePill({
  state,
  onChange,
}: {
  state: DashboardDateState;
  onChange: (fromMs: number, toMs: number) => void;
}) {
  const today = useMemo(() => new Date(), []);
  return (
    <DatePickerPill
      mode={state.mode}
      fromMs={state.currentFromMs}
      toMs={state.currentToMs}
      maxDate={today}
      label={state.mode === "single" ? "Date" : "Range"}
      onChange={onChange}
    />
  );
}

export function PreviousDatePill({
  state,
  onChange,
}: {
  state: DashboardDateState;
  onChange: (fromMs: number, toMs: number) => void;
}) {
  const today = useMemo(() => new Date(), []);
  return (
    <DatePickerPill
      mode={state.mode}
      fromMs={state.previousFromMs}
      toMs={state.previousToMs}
      maxDate={today}
      label="vs"
      leadingIcon={
        <ArrowLeftRight
          className="h-4 w-4 shrink-0 text-indigo-600 pointer-events-none"
          aria-hidden
        />
      }
      onChange={onChange}
    />
  );
}
