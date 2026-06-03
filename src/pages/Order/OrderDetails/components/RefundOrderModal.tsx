import { useEffect, useId, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { Popup } from "../../../../components/Popup";
import { Button } from "../../../../components/Button";
import { post } from "../../../../service/networkHandler";
import { ORDER_BASE_URL } from "../../../../service/endpoints";
import { PARTIAL_REFUND_ENABLED } from "../static";
import type {
  PaymentRefundApiResponse,
  RefundMode,
  RefundOrderModalProps,
} from "../type";

const round2 = (n: number) => Math.round(n * 100) / 100;

const parseAmountInput = (raw: string): number | null => {
  const normalized = raw.trim().replace(",", ".");
  if (normalized === "") return null;
  const n = Number.parseFloat(normalized);
  if (!Number.isFinite(n)) return null;
  return round2(n);
};

export const RefundOrderModal = ({
  isOpen,
  onClose,
  orderId,
  grandTotal,
  refundCap,
  currencyCode,
  countryCode,
  onRefunded,
}: RefundOrderModalProps) => {
  const [mode, setMode] = useState<RefundMode>(null);
  const [partialRaw, setPartialRaw] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const formId = useId();

  const handleClose = () => {
    if (submitting) return;
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmitRefund || amountToSend == null) return;
    setSubmitting(true);
    try {
      const trimmedCountry = countryCode?.trim();
      const res = await post<PaymentRefundApiResponse>(
        `${ORDER_BASE_URL}/payments/refund`,
        {
          orderId,
          amount: round2(amountToSend),
          currency: currencyCode,
        },
        trimmedCountry
          ? { headers: { "x-country": trimmedCountry } }
          : undefined,
      );
      if (res.success === false) {
        toast.error(res.errorCode || res.message || "Refund failed");
        return;
      }
      toast.success("Refund submitted");
      onClose();
      await onRefunded();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Refund failed");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    setMode(null);
    setPartialRaw("");
    setSubmitting(false);
  }, [isOpen]);

  const usingCap =
    refundCap != null && Number.isFinite(refundCap) && refundCap >= 0;
  const capBase = usingCap ? refundCap! : grandTotal;
  const maxRefund = round2(Math.max(0, capBase));

  const partialParsed = useMemo(
    () => parseAmountInput(partialRaw),
    [partialRaw],
  );

  const partialValid =
    partialParsed != null &&
    partialParsed > 0 &&
    partialParsed <= maxRefund + 1e-9;

  const canSubmitRefund =
    maxRefund > 0 &&
    (mode === "full" ||
      (PARTIAL_REFUND_ENABLED && mode === "partial" && partialValid));

  const amountToSend =
    mode === "full"
      ? maxRefund
      : PARTIAL_REFUND_ENABLED && mode === "partial" && partialParsed != null
        ? partialParsed
        : null;

  return (
    <Popup
      isOpen={isOpen}
      onClose={handleClose}
      title="Refund order"
      size="medium"
      footer={
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form={formId}
            variant="primary"
            disabled={!canSubmitRefund || submitting}
          >
            {submitting ? "Refunding…" : "Refund"}
          </Button>
        </div>
      }
    >
      <form id={formId} onSubmit={handleSubmit} className="space-y-5">
        <p className="text-sm text-gray-600">
          Order <span className="font-semibold text-gray-900">#{orderId}</span>
          {usingCap && maxRefund > 0 ? (
            <span className="block mt-2 text-xs text-gray-500">
              Refund is capped to the negative balance difference for this order
              (versus the full grand total).
            </span>
          ) : null}
          {maxRefund > 0 ? (
            <>
              {" "}
              · Maximum refund{" "}
              <span className="font-semibold text-gray-900">
                {currencyCode}{" "}
                {maxRefund.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </>
          ) : (
            <span className="text-amber-700">
              {" "}
              · No refundable total on this order.
            </span>
          )}
        </p>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-gray-800 mb-1">
            Refund type
          </legend>
          <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-gray-200 px-3 py-2.5 has-[:checked]:border-blue-400 has-[:checked]:bg-blue-50/50">
            <input
              type="radio"
              name="refundMode"
              className="mt-1"
              checked={mode === "full"}
              onChange={() => setMode("full")}
            />
            <span>
              <span className="block text-sm font-medium text-gray-900">
                Full refund
              </span>
              <span className="text-xs text-gray-500">
                Refund the full order total ({currencyCode}{" "}
                {maxRefund.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
                ).
              </span>
            </span>
          </label>
          <label
            className={`flex items-start gap-3 rounded-lg border border-gray-200 px-3 py-2.5 ${
              PARTIAL_REFUND_ENABLED
                ? "cursor-pointer has-[:checked]:border-blue-400 has-[:checked]:bg-blue-50/50"
                : "cursor-not-allowed bg-gray-50/60 opacity-75"
            }`}
          >
            <input
              type="radio"
              name="refundMode"
              className="mt-1 shrink-0 disabled:cursor-not-allowed"
              checked={mode === "partial"}
              disabled={!PARTIAL_REFUND_ENABLED}
              onChange={() => {
                if (PARTIAL_REFUND_ENABLED) setMode("partial");
              }}
            />
            <span>
              <span className="block text-sm font-medium text-gray-900">
                Partial refund
              </span>
              <span className="text-xs text-gray-500">
                Enter an amount greater than zero and not above the grand total.
              </span>
              {!PARTIAL_REFUND_ENABLED ? (
                <span className="mt-1 block text-xs font-medium text-gray-400">
                  Unavailable for now — full refund only.
                </span>
              ) : null}
            </span>
          </label>
        </fieldset>

        {PARTIAL_REFUND_ENABLED && mode === "partial" ? (
          <div>
            <label
              htmlFor={`${formId}-amount`}
              className="block text-sm font-semibold text-gray-700 mb-1.5"
            >
              Amount ({currencyCode})
            </label>
            <input
              id={`${formId}-amount`}
              type="text"
              inputMode="decimal"
              value={partialRaw}
              onChange={(e) => setPartialRaw(e.target.value)}
              placeholder="0.00"
              disabled={submitting}
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {partialRaw.trim() !== "" && partialParsed == null ? (
              <p className="mt-1.5 text-xs text-red-600">
                Enter a valid number.
              </p>
            ) : null}
            {partialParsed != null && partialParsed <= 0 ? (
              <p className="mt-1.5 text-xs text-red-600">
                Amount must be greater than zero.
              </p>
            ) : null}
            {partialParsed != null &&
            partialParsed > 0 &&
            partialParsed > maxRefund + 1e-9 ? (
              <p className="mt-1.5 text-xs text-red-600">
                Amount cannot exceed the order grand total.
              </p>
            ) : null}
          </div>
        ) : null}
      </form>
    </Popup>
  );
};
