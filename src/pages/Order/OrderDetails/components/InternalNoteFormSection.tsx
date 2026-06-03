import type { InternalNoteFormSectionProps } from "../type";

export const InternalNoteFormSection = ({
  value,
  onChange,
  disabled,
}: InternalNoteFormSectionProps) => {
  return (
    <div className="border-t border-slate-200 pt-4 mt-2 space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
        Internal note
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        rows={3}
        placeholder="Short team-only note (e.g. verify payment before dispatch)"
        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
      />
    </div>
  );
};
