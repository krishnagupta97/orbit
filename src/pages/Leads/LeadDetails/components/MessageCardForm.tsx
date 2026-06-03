import { useState } from "react";
import { ChevronDown, ChevronUp, Gift } from "lucide-react";

export const MessageCardForm = ({
  message,
  onChange,
  defaultOpen = true,
}: {
  message: string;
  onChange: (message: string) => void;
  defaultOpen?: boolean;
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-none ring-1 ring-slate-900/5">
      <div
        className="flex items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 py-3"
      >
        <span className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
            <Gift className="size-5" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-slate-900">
              Free gift message card
            </span>
            <span className="mt-0.5 block text-xs text-slate-500">
              Printed on the complimentary card (max 250 characters)
            </span>
          </span>
        </span>
        <button
          type="button"
          className="shrink-0 cursor-pointer rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          aria-expanded={open}
          aria-controls="lead-message-inline-panel"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <ChevronUp className="size-5 shrink-0" aria-hidden />
          ) : (
            <ChevronDown className="size-5 shrink-0" aria-hidden />
          )}
        </button>
      </div>
      {open ? (
        <div
          id="lead-message-inline-panel"
          className="border-t border-slate-100 bg-white px-4 py-3"
        >
          <label
            className="mb-1.5 block text-xs font-medium text-slate-600"
            htmlFor="lead-message-inline"
          >
            Your message
          </label>
          <textarea
            id="lead-message-inline"
            rows={5}
            maxLength={250}
            className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-none outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 min-h-[120px] resize-y"
            placeholder="Type your message here…"
            value={message}
            onChange={(e) => onChange(e.target.value)}
          />
          <p className="mt-1 text-right text-xs text-slate-400">
            {message.length}/250
          </p>
        </div>
      ) : null}
    </section>
  );
};
