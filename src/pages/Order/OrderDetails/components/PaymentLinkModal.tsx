import { useEffect, useId, useState } from "react";
import { toast } from "react-toastify";
import { Link2 } from "lucide-react";
import { Popup } from "../../../../components/Popup";
import { Button } from "../../../../components/Button";
import { post } from "../../../../service/networkHandler";
import { ORDER_BASE_URL } from "../../../../service/endpoints";
import type {
  OrderPaymentLinkApiResponse,
  PaymentLinkModalPhase,
  PaymentLinkModalProps,
} from "../type";

export const PaymentLinkModal = ({
  isOpen,
  onClose,
  orderId,
  currencyCode,
  amountDueFormatted,
  onSuccess,
}: PaymentLinkModalProps) => {
  const [phase, setPhase] = useState<PaymentLinkModalPhase>("confirm");
  const [paymentUrl, setPaymentUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const formId = useId();

  const handleCloseModal = () => {
    if (submitting) return;
    onClose();
  };

  const handleGeneratePaymentLink = async () => {
    setSubmitting(true);
    try {
      const res = await post<OrderPaymentLinkApiResponse>(
        `${ORDER_BASE_URL}/${orderId}/payment-link`,
      );
      if (res.success === false || !res.data?.url?.trim()) {
        toast.error(
          res.message?.trim() ||
            res.errorCode?.trim() ||
            "Could not create payment link",
        );
        return;
      }
      setPaymentUrl(res.data.url.trim());
      setPhase("link");
      void onSuccess();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Request failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyPaymentLink = async () => {
    if (!paymentUrl) return;
    try {
      await navigator.clipboard.writeText(paymentUrl);
      toast.success("Link copied to clipboard");
    } catch {
      toast.error("Could not copy — select the link and copy manually");
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    setPhase("confirm");
    setPaymentUrl("");
    setSubmitting(false);
  }, [isOpen]);

  return (
    <Popup
      isOpen={isOpen}
      onClose={handleCloseModal}
      title={phase === "confirm" ? "Generate payment link" : "Payment link"}
      size="medium"
      footer={
        <div className="flex flex-wrap justify-end gap-2">
          {phase === "confirm" ? (
            <>
              <Button
                type="button"
                variant="secondary"
                onClick={handleCloseModal}
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={() => void handleGeneratePaymentLink()}
                disabled={submitting}
              >
                {submitting ? "Generating…" : "Generate link"}
              </Button>
            </>
          ) : (
            <>
              <Button
                type="button"
                variant="secondary"
                onClick={handleCloseModal}
              >
                Close
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={() => void handleCopyPaymentLink()}
              >
                Copy link
              </Button>
            </>
          )}
        </div>
      }
    >
      {phase === "confirm" ? (
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Create a MoneyHash payment link for order{" "}
            <span className="font-semibold text-gray-900">#{orderId}</span> so
            the customer can pay the outstanding balance (
            <span className="font-semibold text-gray-900">
              {amountDueFormatted}
            </span>
            {currencyCode ? (
              <span className="text-gray-500"> · {currencyCode}</span>
            ) : null}
            ).
          </p>
          <p className="text-sm text-gray-500">
            After generation you can copy the URL and send it to the customer.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            Share this link with the customer to collect payment.
          </p>
          <div>
            <label
              htmlFor={`${formId}-url`}
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500"
            >
              Link
            </label>
            <div className="flex gap-2">
              <input
                id={`${formId}-url`}
                readOnly
                value={paymentUrl}
                className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 font-mono text-xs text-gray-900"
              />
            </div>
          </div>
          <p className="flex items-start gap-2 text-xs text-gray-500">
            <Link2 className="mt-0.5 size-3.5 shrink-0" aria-hidden />
            If you generate again, the backend may return an updated link for
            the same order.
          </p>
        </div>
      )}
    </Popup>
  );
};
