import { X } from "lucide-react";
import { Button } from "../../../../components/Button";
import type { PlaceOrderConfirmModalProps } from "../type";

export const PlaceOrderConfirmModal = ({
  paymentMethodType,
  submittingPaymentMethod,
  onClose,
  onConfirm,
}: PlaceOrderConfirmModalProps) => (
  <div
    className="fixed inset-0 z-[110] flex items-center justify-center bg-black/45 p-4"
    role="dialog"
    aria-modal="true"
    aria-labelledby="lead-place-order-title"
    onClick={onClose}
  >
    <div
      className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl ring-1 ring-slate-900/10"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        aria-label="Close"
        onClick={onClose}
      >
        <X className="size-5" />
      </button>
      <h2
        id="lead-place-order-title"
        className="pr-10 text-lg font-semibold text-slate-900"
      >
        Confirm place order
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-600">
        {paymentMethodType === "COD"
          ? "Place this order as cash on delivery (COD)? The backend will approve the order for COD, same as customer checkout."
          : "Place this order with online payment? A payment link may be generated and sent to the sender email when configured."}
      </p>
      <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="secondary"
          size="md"
          disabled={!!submittingPaymentMethod}
          onClick={onClose}
        >
          Cancel
        </Button>
        <Button
          type="button"
          variant="primary"
          size="md"
          disabled={!!submittingPaymentMethod}
          onClick={onConfirm}
        >
          {submittingPaymentMethod
            ? "Submitting..."
            : paymentMethodType === "COD"
              ? "Yes, place COD order"
              : "Yes, place with payment link"}
        </Button>
      </div>
    </div>
  </div>
);
