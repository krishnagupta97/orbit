import { Popup } from "../../Popup";
import { Button } from "../../Button";
import type { InvoiceDownloadDialogProps } from "../type";

export const InvoiceDownloadDialog = ({
  isOpen,
  onClose,
  orderId,
  downloading,
  onConfirm,
}: InvoiceDownloadDialogProps) => {
  const handleClose = () => {
    if (downloading) return;
    onClose();
  };

  return (
    <Popup
      isOpen={isOpen}
      onClose={handleClose}
      title="Download invoice"
      size="medium"
      footer={
        <div className="flex flex-wrap justify-end gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            disabled={downloading}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={() => void onConfirm()}
            disabled={downloading}
          >
            {downloading ? "Preparing PDF…" : "Download PDF"}
          </Button>
        </div>
      }
    >
      <p className="text-sm text-gray-600">
        Generate and download a PDF invoice for order{" "}
        <span className="font-semibold text-gray-900">#{orderId}</span>? The
        file is built in your browser from the current order details shown in
        Orbit.
      </p>
    </Popup>
  );
};
