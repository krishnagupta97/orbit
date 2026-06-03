import { CreditCard } from "lucide-react";
import { PRICE_SUMMARY_DIFFERENCE_CONFIG } from "../static";
import type { PriceSummaryCardProps } from "../type";
import { EmptyNote } from "./EmptyNote";
import { SectionCard } from "./SectionCard";

const moneyCell = (formatted: string) => {
  if (!formatted.trim() || formatted === "—") {
    return <EmptyNote>Not available</EmptyNote>;
  }
  return formatted;
};

export const PriceSummaryCard = ({
  subtotalFormatted,
  discountFormatted,
  taxFormatted,
  shippingFormatted,
  grandTotalFormatted,
  differenceLine,
}: PriceSummaryCardProps) => {
  const differenceConfig = differenceLine
    ? PRICE_SUMMARY_DIFFERENCE_CONFIG[differenceLine.variant]
    : null;

  return (
    <SectionCard icon={<CreditCard />} title="Price summary">
      <div className="space-y-0">
        <div className="flex justify-between gap-4 py-2.5 text-sm border-b border-slate-100">
          <span className="text-slate-600">Subtotal</span>
          <span className="font-medium text-slate-900 tabular-nums text-right min-w-0">
            {moneyCell(subtotalFormatted)}
          </span>
        </div>
        <div className="flex justify-between gap-4 py-2.5 text-sm border-b border-slate-100">
          <span className="text-slate-600">Discount</span>
          <span className="font-medium text-slate-900 tabular-nums text-right min-w-0">
            {moneyCell(discountFormatted)}
          </span>
        </div>
        <div className="flex justify-between gap-4 py-2.5 text-sm border-b border-slate-100">
          <span className="text-slate-600">Tax</span>
          <span className="font-medium text-slate-900 tabular-nums text-right min-w-0">
            {moneyCell(taxFormatted)}
          </span>
        </div>
        <div className="flex justify-between gap-4 py-2.5 text-sm border-b border-slate-100">
          <span className="text-slate-600">Shipping</span>
          <span className="font-medium text-slate-900 tabular-nums text-right min-w-0">
            {moneyCell(shippingFormatted)}
          </span>
        </div>
        <div className="flex justify-between gap-4 pt-4 mt-1 items-baseline">
          <span className="text-base font-bold text-slate-900">
            Grand total
          </span>
          <span className="text-xl font-bold text-slate-900 tabular-nums text-right min-w-0">
            {moneyCell(grandTotalFormatted)}
          </span>
        </div>
        {differenceLine && differenceConfig ? (
          <div
            className={[
              "-mx-5 -mb-5 mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-gray-100 px-5 py-2.5",
              "rounded-b-2xl",
              differenceConfig.stripBg,
            ].join(" ")}
            title={differenceLine.caption}
          >
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <span
                className="shrink-0 text-slate-500 [&>svg]:size-[1.125rem]"
                aria-hidden
              ></span>
              <p
                className={`min-w-0 text-sm font-semibold tracking-tight ${differenceConfig.textTone}`}
              >
                {differenceConfig.summaryText}
              </p>
            </div>
            <span
              className={`shrink-0 text-sm font-semibold tabular-nums ${differenceConfig.textTone}`}
            >
              {differenceLine.formatted}
            </span>
          </div>
        ) : null}
      </div>
    </SectionCard>
  );
};
