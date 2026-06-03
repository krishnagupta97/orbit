import { ListCard } from "../../../../components/ListCard";
import { formatCurrencyAmount, formatDate } from "../../../../utils/shared";
import { DASH, LEAD_TYPE_BADGE_CONFIG } from "../static";
import type { LeadListProps } from "../type";

export const MobileCardList = ({ leads, onOpen, phoneLine }: LeadListProps) => (
  <div className="space-y-3">
    {leads.map((row) => {
      const activate = () => {
        onOpen(row.cartId ?? 0, row.customerId ?? "");
      };

      return (
        <ListCard
          key={row.cartId}
          role="button"
          tabIndex={0}
          onClick={activate}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              activate();
            }
          }}
          aria-label={`Open lead ${row.cartId ?? DASH}`}
          className="cursor-pointer text-left outline-none transition-colors hover:bg-slate-50/80 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          <div className="space-y-4">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Total price
              </p>
              <p className="mt-1 text-lg font-semibold tabular-nums text-slate-900">
                {formatCurrencyAmount(
                  row.currencyCode,
                  row.totalPrice ?? undefined,
                )}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Sender
              </p>
              <div className="mt-1.5 flex flex-col gap-1.5 text-sm text-slate-800">
                <span className="text-base font-semibold leading-snug text-slate-900">
                  {row.senderInfo?.name?.trim() || DASH}
                </span>
                <span className="break-all text-sm text-slate-600">
                  {row.senderInfo?.email?.trim() || DASH}
                </span>
                <span className="text-sm text-slate-700">
                  {phoneLine(row.senderInfo?.dialCode, row.senderInfo?.phone)}
                </span>
              </div>
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Customer
              </p>
              <div className="mt-1.5 flex flex-col gap-1.5 text-sm text-slate-800">
                <span className="text-base font-semibold leading-snug text-slate-900">
                  {row.customerName?.trim() ||
                    row.senderInfo?.name?.trim() ||
                    DASH}
                </span>
                <span className="break-all text-sm text-slate-600">
                  {row.email?.trim() || row.senderInfo?.email?.trim() || DASH}
                </span>
                <span className="text-sm text-slate-700">
                  {phoneLine(row.dialCode, row.phone) !== DASH
                    ? phoneLine(row.dialCode, row.phone)
                    : phoneLine(
                        row.senderInfo?.dialCode,
                        row.senderInfo?.phone,
                      )}
                </span>
              </div>
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Cart status
              </p>
              <div className="mt-1.5 text-sm text-slate-800">
                {row.cartStatus?.trim() ? (
                  <span
                    className={`text-sm font-semibold ${
                      row.cartStatus.trim().toUpperCase() === "CONVERTED"
                        ? "text-emerald-700"
                        : row.cartStatus.trim().toUpperCase() === "PENDING" ||
                            row.cartStatus.trim().toUpperCase() === "ACTIVE"
                          ? "text-red-700"
                          : "text-slate-700"
                    }`}
                  >
                    {row.cartStatus.trim()}
                  </span>
                ) : (
                  <span className="text-sm text-slate-600">{DASH}</span>
                )}
              </div>
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Lead type
              </p>
              <div className="mt-1.5 text-sm text-slate-800">
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
                    LEAD_TYPE_BADGE_CONFIG[row.type ?? "CART_ABANDONED"]
                      .className
                  }`}
                >
                  {LEAD_TYPE_BADGE_CONFIG[row.type ?? "CART_ABANDONED"].label}
                </span>
              </div>
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Activity
              </p>
              <div className="mt-1.5 flex flex-col gap-1.5 text-sm text-slate-800">
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    Lead time
                  </span>
                  <span>{formatDate(row.abandonedAt, true)}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    Updated
                  </span>
                  <span>{formatDate(row.updatedAt, true)}</span>
                </div>
              </div>
            </div>
          </div>
        </ListCard>
      );
    })}
  </div>
);
