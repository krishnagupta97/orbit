import { ChevronDown, ChevronUp } from "lucide-react";
import type { DeliveryNotesCardProps } from "../type";

export const DeliveryNotesCard = ({
  isOpen,
  notes,
  onToggle,
  onChange,
}: DeliveryNotesCardProps) => (
  <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-none ring-1 ring-slate-900/5">
    <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 py-3">
      <span className="text-sm font-semibold text-slate-900">
        Notes for the delivery team
      </span>
      <button
        type="button"
        className="shrink-0 cursor-pointer rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
        aria-expanded={isOpen}
        aria-controls="lead-delivery-notes-panel"
        onClick={onToggle}
      >
        {isOpen ? (
          <ChevronUp className="size-5" aria-hidden />
        ) : (
          <ChevronDown className="size-5" aria-hidden />
        )}
      </button>
    </div>
    {isOpen ? (
      <div
        id="lead-delivery-notes-panel"
        className="border-t border-slate-100 bg-white px-4 py-3"
      >
        <textarea
          id="lead-special"
          rows={3}
          className="w-full min-w-0 resize-y rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-none outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          aria-label="Notes for the delivery team"
          value={notes}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Ring doorbell, leave at reception..."
        />
      </div>
    ) : null}
  </section>
);
