import { useCallback, useMemo, useRef, useState } from "react";
import type { OrderGroupResponse } from "../../../pages/Order/OrderList/type";
import { getOrderInvoiceId, normalizeOrderGroupForInvoice } from "../mappers";

export function useInvoiceDownload(order: OrderGroupResponse | null) {
  const invoiceRef = useRef<HTMLDivElement | null>(null);
  const [downloading, setDownloading] = useState(false);
  const busyRef = useRef(false);

  const invoiceOrder = useMemo(
    () => (order ? normalizeOrderGroupForInvoice(order) : null),
    [order],
  );

  const handleDownloadInvoicePdf = useCallback(async () => {
    const el = invoiceRef.current;
    if (!el || !invoiceOrder || busyRef.current) return;
    busyRef.current = true;
    setDownloading(true);
    try {
      const id = getOrderInvoiceId(invoiceOrder);
      const safe =
        id === "-" ? "order" : String(id).replace(/[/\\?%*:|"<>]/g, "-");
      const filename = `invoice-${safe}.pdf`;
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);

      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        logging: false,
        width: el.scrollWidth,
        windowWidth: el.scrollWidth,
      });

      const imgData = canvas.toDataURL("image/png", 1.0);
      const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "p" });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let yOffset = 0;
      if (imgHeight <= pageHeight) {
        pdf.addImage(
          imgData,
          "PNG",
          0,
          0,
          imgWidth,
          imgHeight,
          undefined,
          "FAST",
        );
      } else {
        while (yOffset < imgHeight) {
          if (yOffset > 0) {
            pdf.addPage();
          }
          pdf.addImage(
            imgData,
            "PNG",
            0,
            -yOffset,
            imgWidth,
            imgHeight,
            undefined,
            "FAST",
          );
          yOffset += pageHeight;
        }
      }

      pdf.save(filename);
    } finally {
      busyRef.current = false;
      setDownloading(false);
    }
  }, [invoiceOrder]);

  return { invoiceRef, invoiceOrder, handleDownloadInvoicePdf, downloading };
}
