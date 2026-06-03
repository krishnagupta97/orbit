import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { formatCurrencyAmount } from "../../../../utils/shared";
import type { FinancialSummaryCardProps } from "../type";

export const FinancialSummaryCard = ({
  priceBreakup,
  currencyCode,
  expandedDefault = true,
}: FinancialSummaryCardProps) => {
  const [showBreakdown, setShowBreakdown] = useState(expandedDefault);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-none ring-1 ring-slate-900/5">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 border-b border-slate-100 bg-white px-4 py-3 text-left transition hover:bg-slate-50/80"
        onClick={() => setShowBreakdown((value) => !value)}
      >
        <span className="min-w-0 text-base font-semibold text-slate-900">
          Total amount{" "}
          <span className="font-bold tabular-nums text-slate-900">
            {formatCurrencyAmount(currencyCode, priceBreakup?.grandTotal)}
          </span>
        </span>
        {showBreakdown ? (
          <ChevronUp className="size-5 shrink-0 text-slate-400" />
        ) : (
          <ChevronDown className="size-5 shrink-0 text-slate-400" />
        )}
      </button>
      {showBreakdown ? (
        <div className="divide-y divide-slate-100 px-4 py-1">
          <div className="flex items-baseline justify-between gap-4 py-2 text-sm">
            <span className="text-slate-600">Item total</span>
            <span className="font-semibold tabular-nums text-slate-900">
              {formatCurrencyAmount(currencyCode, priceBreakup?.subtotal)}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2 text-sm">
            <span className="text-slate-600">Discount</span>
            <span className="font-semibold tabular-nums text-slate-900">
              {formatCurrencyAmount(currencyCode, priceBreakup?.discountTotal)}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2 text-sm">
            <span className="text-slate-600">Tax</span>
            <span className="font-semibold tabular-nums text-slate-900">
              {formatCurrencyAmount(currencyCode, priceBreakup?.taxTotal)}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2 text-sm">
            <span className="text-slate-600">Shipping</span>
            <span className="font-semibold tabular-nums text-slate-900">
              {formatCurrencyAmount(currencyCode, priceBreakup?.shippingTotal)}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-2 text-sm">
            <span className="text-slate-600">Total</span>
            <span className="text-base font-bold tabular-nums text-slate-900">
              {formatCurrencyAmount(currencyCode, priceBreakup?.grandTotal)}
            </span>
          </div>
        </div>
      ) : null}
    </section>
  );
};
