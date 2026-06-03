import { DAY_IN_MS } from "../static";
import type { DashboardHeaderProps } from "../types";
import {
  CompareToggle,
  CurrentDatePill,
  ModeToggle,
  PreviousDatePill,
} from "./DateRangeControls";

export function DashboardHeader({ state, onChange }: DashboardHeaderProps) {
  const getStartOfDayMs = (dateMs: number) => {
    const date = new Date(dateMs);
    date.setHours(0, 0, 0, 0);
    return date.getTime();
  };

  const getPreviousRange = (fromMs: number, toMs: number) => {
    const rangeLengthDays = Math.round((toMs - fromMs) / DAY_IN_MS) + 1;
    const previousToMs = getStartOfDayMs(fromMs - DAY_IN_MS);
    const previousFromMs = getStartOfDayMs(
      previousToMs - (rangeLengthDays - 1) * DAY_IN_MS,
    );
    return { previousFromMs, previousToMs };
  };

  const handleModeChange = (mode: DashboardHeaderProps["state"]["mode"]) => {
    if (mode === state.mode) return;
    const todayMs = getStartOfDayMs(Date.now());
    const currentFromMs =
      mode === "range" ? getStartOfDayMs(todayMs - 6 * DAY_IN_MS) : todayMs;
    const currentToMs = todayMs;
    const previousRange = getPreviousRange(currentFromMs, currentToMs);
    onChange({
      ...state,
      mode,
      currentFromMs,
      currentToMs,
      previousFromMs: previousRange.previousFromMs,
      previousToMs: previousRange.previousToMs,
    });
  };

  const handleCurrentChange = (fromMs: number, toMs: number) => {
    const previousRange = getPreviousRange(fromMs, toMs);
    onChange({
      ...state,
      currentFromMs: fromMs,
      currentToMs: toMs,
      previousFromMs: previousRange.previousFromMs,
      previousToMs: previousRange.previousToMs,
    });
  };

  const handlePreviousChange = (fromMs: number, toMs: number) => {
    onChange({
      ...state,
      previousFromMs: fromMs,
      previousToMs: toMs,
    });
  };

  const handleCompareToggle = (enabled: boolean) => {
    if (enabled) {
      const previousRange = getPreviousRange(
        state.currentFromMs,
        state.currentToMs,
      );
      onChange({
        ...state,
        compareEnabled: true,
        previousFromMs: previousRange.previousFromMs,
        previousToMs: previousRange.previousToMs,
      });
      return;
    }
    onChange({ ...state, compareEnabled: false });
  };

  return (
    <div className="mb-2 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 lg:text-5xl">
          Dashboard
        </h1>
        <div className="flex flex-wrap items-center gap-3">
          <CurrentDatePill state={state} onChange={handleCurrentChange} />
          {state.compareEnabled ? (
            <PreviousDatePill state={state} onChange={handlePreviousChange} />
          ) : null}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="max-w-xl text-base text-gray-600 sm:text-lg">
          Day or range totals, mix, payment modes and hourly detail
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <ModeToggle mode={state.mode} onChange={handleModeChange} />
          <CompareToggle
            enabled={state.compareEnabled}
            onChange={handleCompareToggle}
          />
        </div>
      </div>
    </div>
  );
}
