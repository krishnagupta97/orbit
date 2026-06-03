export type InvoiceProps = {
  order: Record<string, unknown> | null | undefined;
};

export type InvoiceDownloadDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  orderId: number;
  downloading: boolean;
  onConfirm: () => void | Promise<void>;
};
