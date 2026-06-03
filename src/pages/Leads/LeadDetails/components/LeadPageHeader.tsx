import { LEAD_TYPE_HEADER_CONFIG } from "../static";
import type { LeadPageHeaderProps } from "../type";

export const LeadPageHeader = ({
  cartId,
  itemCount,
  cartStatus,
  type,
  orderHash,
  customerId,
  salesChannel,
}: LeadPageHeaderProps) => {
  const leadTypeConfig = LEAD_TYPE_HEADER_CONFIG[type ?? "CART_ABANDONED"];

  return (
    <header className="border-b border-slate-200/90 pb-5">
      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <h1 className="shrink-0 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          Cart{" "}
          <span className="font-semibold text-slate-500">
            ({itemCount} {itemCount === 1 ? "item" : "items"})
          </span>
        </h1>

        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 text-sm text-slate-600 sm:justify-end sm:text-[15px]">
          {cartStatus?.trim() ? (
            <>
              <span className="text-slate-500">Status </span>
              <span className="font-semibold text-slate-800">
                {cartStatus.trim()}
              </span>
              <span className="h-4 w-px shrink-0 bg-slate-200" aria-hidden />
            </>
          ) : null}

          <span className="text-slate-500">Lead type </span>

          <span className="font-semibold text-slate-800">
            {leadTypeConfig.label}
          </span>

          <span className="h-4 w-px shrink-0 bg-slate-200" aria-hidden />

          {leadTypeConfig.showOrderHash && orderHash?.trim() ? (
            <>
              <span className="text-slate-500">Order hash </span>
              <span className="max-w-[14rem] truncate font-mono text-xs font-semibold text-slate-800 sm:max-w-[18rem]">
                {orderHash.trim()}
              </span>
              <span className="h-4 w-px shrink-0 bg-slate-200" aria-hidden />
            </>
          ) : null}

          <span className="tabular-nums">Cart #{cartId ?? "—"}</span>
          {salesChannel?.trim() ? (
            <>
              <span className="h-4 w-px shrink-0 bg-slate-200" aria-hidden />
              <span>{salesChannel.trim()}</span>
            </>
          ) : null}

          <span className="h-4 w-px shrink-0 bg-slate-200" aria-hidden />
          <span className="text-slate-500">Customer </span>
          <span className="font-medium text-slate-800">{customerId}</span>
        </div>
      </div>
    </header>
  );
};
