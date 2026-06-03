import { useEffect, useId, useMemo, useState } from "react";
import { AlertTriangle, CreditCard } from "lucide-react";
import { Popup } from "../../../../components/Popup";
import { Button } from "../../../../components/Button";
import { Selector } from "../../../../components/Selector";
import { isPaymentStatusPending } from "../../../../utils/shared";
import {
  CAPTURED_PAYMENT_STATUS,
  CHANGE_PAYMENT_STATUS_FORM_ID,
  PAYMENT_STATUS_OPTIONS,
} from "../static";
import type {
  AdminOrderPaymentStatus,
  ChangePaymentStatusModalProps,
  OrderEditRequest,
} from "../type";

export const ChangePaymentStatusModal = ({
  isOpen,
  onClose,
  currentPaymentStatus,
  onSave,
  saving,
}: ChangePaymentStatusModalProps) => {
  const paymentStatusLabelId = useId();

  const [selectedPaymentStatus, setSelectedPaymentStatus] =
    useState<AdminOrderPaymentStatus>(CAPTURED_PAYMENT_STATUS);

  const canChangePaymentStatus = useMemo(
    () => isPaymentStatusPending(currentPaymentStatus),
    [currentPaymentStatus],
  );

  const handleCloseModal = () => {
    if (saving) return;
    onClose();
  };

  const handleConfirmPaymentStatusChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !canChangePaymentStatus ||
      selectedPaymentStatus !== CAPTURED_PAYMENT_STATUS
    ) {
      return;
    }
    const body: OrderEditRequest = { paymentStatus: CAPTURED_PAYMENT_STATUS };
    const ok = await onSave(body);
    if (ok) onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    setSelectedPaymentStatus(CAPTURED_PAYMENT_STATUS);
  }, [isOpen]);

  return (
    <Popup
      isOpen={isOpen}
      onClose={handleCloseModal}
      title="Mark payment as captured"
      size="medium"
      footer={
        <div className="flex flex-wrap justify-end gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={handleCloseModal}
            disabled={saving}
          >
            Cancel
          </Button>
          {canChangePaymentStatus ? (
            <Button
              type="submit"
              form={CHANGE_PAYMENT_STATUS_FORM_ID}
              variant="primary"
              disabled={saving}
            >
              {saving ? "Updating…" : "Confirm update"}
            </Button>
          ) : null}
        </div>
      }
    >
      <form
        id={CHANGE_PAYMENT_STATUS_FORM_ID}
        onSubmit={handleConfirmPaymentStatusChange}
        className="space-y-5"
      >
        {!canChangePaymentStatus ? (
          <p className="text-sm text-slate-600">
            Marking payment as captured is only available when the order&apos;s
            payment status is <strong>pending</strong>. Current status:{" "}
            <span className="font-mono">
              {currentPaymentStatus?.trim() || "—"}
            </span>
            .
          </p>
        ) : (
          <>
            <div
              className="flex gap-3 rounded-lg border border-amber-200 bg-amber-50/90 p-4 text-sm text-amber-950"
              role="alert"
            >
              <AlertTriangle
                className="size-5 shrink-0 text-amber-600"
                aria-hidden
              />
              <div className="min-w-0 space-y-2">
                <p className="font-semibold text-amber-950">
                  You are about to mark this order as payment{" "}
                  <strong>captured</strong>.
                </p>
                <ul className="list-disc space-y-1 pl-4 text-amber-900/95">
                  <li>
                    This implies payment has been collected; refund and
                    reconciliation rules may change.
                  </li>
                  {/* When PENDING is offered again in the selector, restore: pending / fulfilment bullet. */}
                  <li>
                    Only continue when you have verified the real payment state
                    with finance or your payment provider.
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm text-slate-700">
              <p className="font-medium text-slate-800">
                Current value in system
              </p>
              <p className="mt-1 font-mono text-slate-600">
                {currentPaymentStatus?.trim()
                  ? currentPaymentStatus.trim()
                  : "—"}
              </p>
            </div>

            <div>
              <div
                id={paymentStatusLabelId}
                className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800"
              >
                <CreditCard className="size-4 text-slate-500" aria-hidden />
                New payment status
              </div>
              <Selector<AdminOrderPaymentStatus>
                options={PAYMENT_STATUS_OPTIONS}
                value={selectedPaymentStatus}
                onChange={(paymentStatus) => {
                  if (paymentStatus === CAPTURED_PAYMENT_STATUS) {
                    setSelectedPaymentStatus(paymentStatus);
                  }
                }}
                placeholder="Select status"
                isDisabled={saving}
                isClearable={false}
                className="w-full max-w-md"
              />
            </div>
          </>
        )}
      </form>
    </Popup>
  );
};
