import type { LeadDateModeToggleProps } from "../type";

export const LeadDateModeToggle = ({
  mode,
  onChange,
}: LeadDateModeToggleProps) => (
  <div
    className="inline-flex h-[38px] items-center rounded-lg border border-slate-200 bg-white p-1 shadow-sm"
    role="tablist"
    aria-label="Date selection mode"
  >
    {(["single", "range"] as const).map((value) => {
      const active = mode === value;
      return (
        <button
          key={value}
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => onChange(value)}
          className={`h-full cursor-pointer rounded-md px-3 text-sm font-semibold transition ${
            active
              ? "bg-blue-600 text-white shadow"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          {value === "single" ? "Date" : "Range"}
        </button>
      );
    })}
  </div>
);
