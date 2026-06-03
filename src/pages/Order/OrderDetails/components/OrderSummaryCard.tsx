import type { OrderSummaryCardProps } from "../type";
import { EmptyNote } from "./EmptyNote";

export const OrderSummaryCard = ({
  orderId,
  oldShopifyNo,
  countryCode,
  createdAt,
  updatedAt,
  paymentStatusBadge,
  orderStatusBadge,
  actions,
}: OrderSummaryCardProps) => {
  const hasActions = Boolean(actions);

  return (
    <div className="relative rounded-xl border border-slate-200/85 bg-white shadow-md shadow-slate-200/50 sm:rounded-2xl">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/[0.06] via-transparent to-violet-500/[0.05] sm:from-indigo-500/[0.07] sm:to-violet-500/[0.06]" />
      <div
        className={`relative px-4 pb-4 pt-4 sm:px-6 sm:py-6 ${hasActions ? "sm:pb-6" : ""}`}
      >
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:items-start lg:gap-x-8">
          <div className="min-w-0 col-span-2 lg:col-span-1">
            <p className="mb-1 text-[11px] font-bold uppercase tracking-widest text-slate-500">
              Order
            </p>
            <h1 className="text-xl font-bold leading-tight tracking-tight text-slate-900 sm:text-2xl lg:text-3xl">
              {oldShopifyNo?.trim() ? (
                <div className="flex min-w-0 flex-col gap-1">
                  <span className="break-all font-mono font-bold tracking-tight">
                    {oldShopifyNo.trim()}
                  </span>
                  <span className="font-mono text-sm font-normal leading-snug text-slate-500 sm:text-base lg:text-lg">
                    #{orderId}
                  </span>
                </div>
              ) : (
                <span className="font-mono">#{orderId}</span>
              )}
            </h1>

            <div className="mt-3 flex min-w-0 flex-col gap-2 text-[11px] leading-snug text-slate-600 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:text-xs sm:text-slate-500">
              {countryCode?.trim() ? (
                <span className="w-fit shrink-0 rounded-md bg-slate-100 px-2 py-1 font-medium text-slate-700">
                  {countryCode}
                </span>
              ) : (
                <EmptyNote>No country</EmptyNote>
              )}
              {createdAt != null || updatedAt != null ? (
                <span className="min-w-0 break-words sm:max-w-none">
                  {createdAt != null ? (
                    <>
                      Created {String(createdAt)}
                      {updatedAt != null &&
                      String(updatedAt) !== String(createdAt) ? (
                        <span>{` · Updated ${String(updatedAt)}`}</span>
                      ) : null}
                    </>
                  ) : (
                    <>Updated {String(updatedAt)}</>
                  )}
                </span>
              ) : (
                <EmptyNote>No order timeline</EmptyNote>
              )}
            </div>
          </div>

          <div className="flex min-w-0 w-full flex-col gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:text-[11px] sm:font-semibold sm:tracking-wide">
              Payment status
            </span>
            <div className="min-w-0 w-full [&>span]:justify-center [&>span]:rounded-lg [&>span]:text-sm [&>span]:font-semibold sm:[&>span]:justify-start sm:[&>span]:rounded-md sm:[&>span]:py-1 sm:[&>span]:font-medium [&>span]:flex [&>span]:min-h-[2.75rem] [&>span]:w-full [&>span]:px-4 [&>span]:py-2.5 sm:[&>span]:inline-flex sm:[&>span]:min-h-0 sm:[&>span]:w-auto sm:[&>span]:px-2.5">
              {paymentStatusBadge ?? <EmptyNote>No payment status</EmptyNote>}
            </div>
          </div>
          <div className="flex min-w-0 w-full flex-col gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:text-[11px] sm:font-semibold sm:tracking-wide">
              Delivery status
            </span>
            <div className="min-w-0 w-full [&>span]:justify-center [&>span]:rounded-lg [&>span]:text-sm [&>span]:font-semibold sm:[&>span]:justify-start sm:[&>span]:rounded-md sm:[&>span]:py-1 sm:[&>span]:font-medium [&>span]:flex [&>span]:min-h-[2.75rem] [&>span]:w-full [&>span]:py-3 sm:[&>span]:inline-flex sm:[&>span]:min-h-0 sm:[&>span]:w-auto">
              {orderStatusBadge ?? <EmptyNote>No delivery status</EmptyNote>}
            </div>
          </div>
        </div>

        {hasActions ? (
          <div className="mt-5 border-t border-slate-100 pt-4 sm:mt-6 sm:pt-5">
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:flex-wrap sm:items-center sm:justify-end sm:gap-3">
              {actions}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
