import { useCallback, useMemo, useState } from "react";
import { Tag } from "lucide-react";
import { toast } from "react-toastify";
import { put } from "../../../../service/networkHandler";
import { ORDER_BASE_URL } from "../../../../service/endpoints";
import type { OrderCouponCardProps, OrderEditApiResponse } from "../type";

export const OrderCouponCard = ({
  orderId,
  promoCode,
  onApplied,
}: OrderCouponCardProps) => {
  const [code, setCode] = useState("");
  const [applying, setApplying] = useState(false);
  const [removing, setRemoving] = useState(false);

  const appliedCode = useMemo(
    () => (promoCode != null ? String(promoCode).trim() : ""),
    [promoCode],
  );

  const hasAppliedPromo = appliedCode.length > 0;

  const handleApplyPromo = useCallback(async () => {
    const trimmed = code.trim();
    if (!trimmed) {
      toast.warn("Enter a coupon code");
      return;
    }
    setApplying(true);
    try {
      const res = await put<OrderEditApiResponse>(
        `${ORDER_BASE_URL}/${orderId}`,
        { couponCode: trimmed },
      );
      if (res.success === false) {
        toast.error(res.errorCode || res.message || "Could not apply coupon");
        return;
      }
      toast.success("Coupon applied");
      setCode("");
      const ok = await onApplied();
      if (!ok) {
        toast.error("Coupon saved but failed to refresh order");
      }
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Could not apply coupon");
    } finally {
      setApplying(false);
    }
  }, [code, orderId, onApplied]);

  const handleRemovePromo = useCallback(async () => {
    setRemoving(true);
    try {
      const res = await put<OrderEditApiResponse>(`${ORDER_BASE_URL}/${orderId}`, {
        action: "REMOVE_PROMO",
      });
      if (res.success === false) {
        toast.error(res.errorCode || res.message || "Could not remove promo");
        return;
      }
      toast.success("Promo removed");
      const ok = await onApplied();
      if (!ok) {
        toast.error("Promo removed but failed to refresh order");
      }
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Could not remove promo");
    } finally {
      setRemoving(false);
    }
  }, [orderId, onApplied]);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/35">
      <div className="flex items-center gap-2.5 border-b border-slate-100 bg-gradient-to-r from-slate-50/95 to-white px-5 py-3.5">
        <span className="shrink-0 text-[#6B7300] [&>svg]:size-[1.125rem]">
          <Tag aria-hidden />
        </span>
        <h2 className="text-sm font-semibold tracking-tight text-slate-900">
          Apply coupon here
        </h2>
      </div>
      <div className="space-y-4 p-5">
        {hasAppliedPromo ? (
          <div
            className="flex items-center gap-3 rounded-lg border border-slate-200/90 border-l-[3px] border-l-[#6B7300] bg-slate-50 py-2.5 pl-3.5 pr-2.5 shadow-sm"
            role="status"
            aria-label={`Promo applied: ${appliedCode}`}
          >
            <div className="min-w-0 flex-1">
              <p className="text-[0.625rem] font-semibold uppercase tracking-wide text-slate-500">
                Applied promo
              </p>
              <p
                className="truncate text-sm font-semibold tracking-tight text-[#6B7300]"
                title={appliedCode}
              >
                {appliedCode}
              </p>
            </div>
            <button
              type="button"
              disabled={applying || removing}
              onClick={() => {
                void handleRemovePromo();
              }}
              className="flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-red-300/95 bg-rose-50 px-3.5 text-xs font-semibold text-red-600 shadow-sm transition-colors duration-150 hover:border-red-400 hover:bg-rose-100 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100"
            >
              {removing ? "…" : "Remove"}
            </button>
          </div>
        ) : null}

        <form
          className={
            hasAppliedPromo
              ? "border-t border-slate-100 pt-4"
              : undefined
          }
          onSubmit={(e) => {
            e.preventDefault();
            void handleApplyPromo();
          }}
        >
          <div className="flex min-h-[2.875rem] items-center gap-1 rounded-xl border border-slate-200/95 bg-white pl-3.5 shadow-[inset_0_1px_2px_rgba(15,23,42,0.045)] transition-[border-color,box-shadow] duration-200 focus-within:border-blue-300/85 focus-within:shadow-[inset_0_1px_2px_rgba(15,23,42,0.04),0_0_0_3px_rgba(59,130,246,0.12)]">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter Coupon Code"
              autoComplete="off"
              disabled={applying || removing}
              className="min-h-[2.875rem] min-w-0 flex-1 border-0 bg-transparent py-2.5 pr-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-0 disabled:cursor-not-allowed disabled:opacity-60"
              aria-label="Coupon code"
            />
            <button
              type="submit"
              disabled={applying || removing}
              className="mr-1.5 flex h-9 shrink-0 cursor-pointer items-center justify-center self-center rounded-lg px-3 text-sm font-semibold leading-none text-blue-700 transition-colors duration-150 hover:bg-blue-50 hover:text-blue-800 active:bg-blue-100/90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100"
            >
              {applying ? "…" : "Apply"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
