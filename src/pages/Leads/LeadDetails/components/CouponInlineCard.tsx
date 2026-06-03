import { Tag } from "lucide-react";
import type { CouponInlineCardProps } from "../type";

export const CouponInlineCard = ({
  promoCode,
  appliedCouponCode,
  onPromoCodeChange,
  onApply,
  onRemove,
  busy,
}: CouponInlineCardProps) => {
  const applied = (appliedCouponCode ?? "").trim();

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-none ring-1 ring-slate-900/5">
      <div className="flex items-center gap-2 border-b border-slate-100 bg-white px-4 py-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-700">
          <Tag className="size-4" aria-hidden />
        </span>
        <h2 className="text-sm font-semibold tracking-tight text-slate-900">
          Apply coupon here
        </h2>
      </div>
      <div className="space-y-3 px-4 py-3">
        {applied ? (
          <div className="flex items-stretch gap-0 overflow-hidden rounded-xl border border-slate-300 bg-white shadow-none">
            <div
              className="w-1 shrink-0 bg-emerald-600"
              aria-hidden
            />
            <div className="flex min-w-0 flex-1 items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Applied promo
                </p>
                <p className="truncate font-semibold text-emerald-800">
                  {applied}
                </p>
              </div>
              <button
                type="button"
                className="shrink-0 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={busy}
                onClick={onRemove}
              >
                Remove
              </button>
            </div>
          </div>
        ) : null}

        <div>
          {applied ? (
            <p className="mb-2 text-xs font-medium text-slate-500">
              Add another code
            </p>
          ) : null}
          <div className="relative flex rounded-xl border border-slate-300 bg-white shadow-none focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
            <input
              className="min-w-0 flex-1 rounded-l-xl border-0 bg-transparent py-3 pl-4 pr-2 text-sm text-slate-900 outline-none ring-0 placeholder:text-slate-400"
              placeholder="Enter coupon code"
              value={promoCode}
              onChange={(e) => onPromoCodeChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  onApply();
                }
              }}
            />
            <div className="flex shrink-0 items-center pr-2">
              <button
                type="button"
                className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-none transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                disabled={busy || !promoCode.trim()}
                onClick={onApply}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
