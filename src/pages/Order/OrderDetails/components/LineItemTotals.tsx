import type { LineItemTotalsProps } from "../type";

export const LineItemTotals = ({
  quantity,
  unitPrice,
  lineTotal,
  formatMoney,
  compact,
}: LineItemTotalsProps) => {
  const displayQuantity =
    quantity !== undefined && quantity !== null && Number.isFinite(Number(quantity))
      ? Math.floor(Number(quantity))
      : null;

  const hasUnitPrice = unitPrice != null && Number.isFinite(Number(unitPrice));

  const displayLineTotal =
    lineTotal != null && Number.isFinite(Number(lineTotal))
      ? Number(lineTotal)
      : displayQuantity != null && hasUnitPrice
        ? displayQuantity * Number(unitPrice)
        : undefined;

  return (
    <div
      className={`flex flex-wrap items-end gap-x-6 gap-y-2 border-t pt-2 ${
        compact ? "mt-1.5 border-slate-200/80 pt-1.5" : "mt-2 border-slate-100"
      }`}
    >
      <div className="min-w-[3.5rem]">
        <div
          className={
            compact
              ? "text-[9px] font-semibold uppercase tracking-wide text-slate-500"
              : "text-[10px] font-semibold uppercase tracking-wide text-slate-500"
          }
        >
          Qty
        </div>
        <div
          className={
            compact
              ? "text-[11px] font-semibold tabular-nums text-slate-900"
              : "text-sm font-semibold tabular-nums text-slate-900"
          }
        >
          {displayQuantity ?? "—"}
        </div>
      </div>
      <div className="min-w-[5rem]">
        <div
          className={
            compact
              ? "text-[9px] font-semibold uppercase tracking-wide text-slate-500"
              : "text-[10px] font-semibold uppercase tracking-wide text-slate-500"
          }
        >
          Unit
        </div>
        <div
          className={
            compact
              ? "text-[11px] font-medium tabular-nums text-slate-800"
              : "text-sm font-medium tabular-nums text-slate-800"
          }
        >
          {formatMoney(hasUnitPrice ? Number(unitPrice) : undefined)}
        </div>
      </div>
      <div className="min-w-[5.5rem]">
        <div
          className={
            compact
              ? "text-[9px] font-semibold uppercase tracking-wide text-slate-500"
              : "text-[10px] font-semibold uppercase tracking-wide text-slate-500"
          }
        >
          Line total
        </div>
        <div
          className={
            compact
              ? "text-[11px] font-bold tabular-nums text-slate-900"
              : "text-base font-bold tabular-nums text-slate-900"
          }
        >
          {formatMoney(displayLineTotal)}
        </div>
      </div>
    </div>
  );
};
