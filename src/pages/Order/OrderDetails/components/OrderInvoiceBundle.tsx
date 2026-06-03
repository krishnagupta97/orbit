import { useEffect } from "react";
import { Invoice } from "../../../../components/Invoice";
import { InvoiceDownloadDialog } from "../../../../components/Invoice/components/InvoiceDownloadDialog";
import { useInvoiceDownload } from "../../../../components/Invoice/hooks/useInvoiceDownload";
import type { OrderGroupResponse } from "../../OrderList/type";

type OrderInvoiceBundleProps = {
  order: OrderGroupResponse;
  invoiceModalOpen: boolean;
  onCloseModal: () => void;
  onDownloadingChange: (downloading: boolean) => void;
};

export default function OrderInvoiceBundle({
  order,
  invoiceModalOpen,
  onCloseModal,
  onDownloadingChange,
}: OrderInvoiceBundleProps) {
  const { invoiceRef, invoiceOrder, handleDownloadInvoicePdf, downloading } =
    useInvoiceDownload(order);

  useEffect(() => {
    onDownloadingChange(downloading);
  }, [downloading, onDownloadingChange]);

  useEffect(
    () => () => {
      onDownloadingChange(false);
    },
    [onDownloadingChange],
  );

  return (
    <>
      {invoiceOrder ? (
        <div
          className="fixed top-0 left-0 -z-50 pointer-events-none overflow-hidden opacity-0"
          style={{ width: 800 }}
          aria-hidden
        >
          <Invoice ref={invoiceRef} order={invoiceOrder} />
        </div>
      ) : null}

      <InvoiceDownloadDialog
        isOpen={invoiceModalOpen}
        onClose={onCloseModal}
        orderId={order.orderId}
        downloading={downloading}
        onConfirm={async () => {
          await handleDownloadInvoicePdf();
          onCloseModal();
        }}
      />
    </>
  );
}
