import { formatCurrencyAmount, formatDate } from "../../../../utils/shared";
import { DASH, LEAD_TYPE_BADGE_CONFIG } from "../static";
import type { LeadListProps } from "../type";

export const DesktopTable = ({ leads, onOpen, phoneLine }: LeadListProps) => (
  <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm shadow-slate-200/50 ring-1 ring-slate-900/5">
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-slate-50/80 text-xs font-semibold tracking-wide text-slate-600">
            <th className="px-4 py-3">Total price</th>
            <th className="min-w-[12rem] px-4 py-3">Sender</th>
            <th className="min-w-[12rem] px-4 py-3">Customer</th>
            <th className="px-4 py-3">Cart status</th>
            <th className="px-4 py-3">Lead type</th>
            <th className="min-w-[10rem] px-4 py-3">Activity</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {leads.map((row) => (
            <tr
              key={row.cartId}
              role="button"
              tabIndex={0}
              className="cursor-pointer bg-white align-top transition-colors hover:bg-slate-50/80"
              onClick={() => onOpen(row.cartId ?? 0, row.customerId ?? "")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onOpen(row.cartId ?? 0, row.customerId ?? "");
                }
              }}
              aria-label={`Open lead ${row.cartId ?? DASH}`}
            >
              <td className="px-4 py-4 align-middle text-base font-semibold tabular-nums text-slate-900">
                {formatCurrencyAmount(
                  row.currencyCode,
                  row.totalPrice ?? undefined,
                )}
              </td>
              <td className="px-4 py-4 text-slate-800">
                <div className="flex flex-col gap-1.5">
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
              </td>
              <td className="px-4 py-4 text-slate-800">
                <div className="flex flex-col gap-1.5">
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
              </td>
              <td className="px-4 py-4 align-middle">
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
              </td>
              <td className="px-4 py-4 align-middle">
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
                    LEAD_TYPE_BADGE_CONFIG[row.type ?? "CART_ABANDONED"]
                      .className
                  }`}
                >
                  {LEAD_TYPE_BADGE_CONFIG[row.type ?? "CART_ABANDONED"].label}
                </span>
              </td>
              <td className="px-4 py-4 align-middle text-sm text-slate-600">
                <div className="flex flex-col gap-1.5">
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
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
