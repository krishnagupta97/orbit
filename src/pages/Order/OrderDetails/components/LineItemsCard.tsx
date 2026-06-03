import { Package } from "lucide-react";
import type { LineItemsCardProps } from "../type";
import { EmptyNote } from "./EmptyNote";
import {
  hasLinePersonalizationContent,
  LineItemPersonalizationBlock,
} from "./LineItemPersonalizationBlock";
import { LineItemTotals } from "./LineItemTotals";
import { LineItemsLineThumb } from "./LineItemsLineThumb";
import { SectionCard } from "./SectionCard";

export const LineItemsCard = ({
  itemCount,
  lines,
  formatMoney,
  headerAction,
  onEditPersonalization,
}: LineItemsCardProps) => (
  <SectionCard
    icon={<Package />}
    title={`Line items (${itemCount})`}
    headerAction={headerAction}
  >
    {itemCount === 0 ? (
      <EmptyNote>No line items</EmptyNote>
    ) : (
      <ul className="space-y-4">
        {lines.map((line, lineIdx) => {
          const addOns = line.addOns ?? [];

          return (
            <li
              key={`${lineIdx}-${line.productId ?? line.sku ?? ""}`}
              className="overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm shadow-slate-200/30"
            >
              <div className="p-4 sm:p-5">
                <div className="flex gap-4">
                  <LineItemsLineThumb imageUrl={line.imageUrl} />
                  <div className="min-w-0 flex-1 flex flex-col justify-between gap-2">
                    <h3 className="font-semibold text-slate-900 text-sm sm:text-base leading-snug pr-2">
                      {line.productName ?? "—"}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-600">
                      {line.sku ? (
                        <span className="font-mono bg-white px-2 py-0.5 rounded border border-slate-200/80">
                          SKU {line.sku}
                        </span>
                      ) : null}
                    </div>
                    <LineItemTotals
                      quantity={line.quantity}
                      unitPrice={line.unitPrice}
                      lineTotal={line.lineTotal}
                      formatMoney={formatMoney}
                    />
                  </div>
                </div>
              </div>

              {hasLinePersonalizationContent(line.personalizedDetails) ||
              onEditPersonalization ? (
                <div className="border-t border-slate-200/80 bg-slate-50/60 px-4 py-4 sm:px-5 sm:py-4">
                  <LineItemPersonalizationBlock
                    personalizedDetails={line.personalizedDetails}
                    onEdit={
                      onEditPersonalization
                        ? () => onEditPersonalization(lineIdx)
                        : undefined
                    }
                  />
                </div>
              ) : null}

              {addOns.length > 0 ? (
                <div className="border-t border-slate-200/80 bg-slate-100/70 px-4 py-3 sm:px-5 sm:py-4">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-600">
                    Add ons
                  </p>
                  <ul className="space-y-3">
                    {addOns.map((addon, aIdx) => (
                      <li
                        key={`${lineIdx}-addon-${aIdx}-${addon.productId ?? addon.sku ?? ""}`}
                        className="flex gap-3 rounded-lg bg-white/90 p-3 border border-slate-200/60 shadow-sm"
                      >
                        <LineItemsLineThumb imageUrl={addon.imageUrl} compact />
                        <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                          <p className="font-semibold text-slate-900 text-sm leading-snug">
                            {addon.productName?.trim() || "Add-on"}
                          </p>
                          <LineItemTotals
                            quantity={addon.quantity}
                            unitPrice={addon.unitPrice}
                            lineTotal={addon.lineTotal}
                            formatMoney={formatMoney}
                            compact
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    )}
  </SectionCard>
);
