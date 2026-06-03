import type { AdminOrdersBatchAction } from "./type";

export const ORDER_BATCH_STATUS_MENU_ITEMS: {
  action: AdminOrdersBatchAction;
  label: string;
}[] = [
  { action: "ACCEPT", label: "Accept order" },
  { action: "MARK_PRINTED", label: "Mark printed" },
  { action: "ASSIGN_VENDOR", label: "Assign vendor" },
  { action: "ASSIGN_DRIVER", label: "Allocate driver" },
  { action: "OUT_FOR_DELIVERY", label: "Out for delivery" },
  { action: "DELIVERED", label: "Delivered" },
  { action: "ATTEMPTED", label: "Attempted" },
  { action: "REJECT", label: "Reject" },
  { action: "CANCEL", label: "Cancel" },
];
