import type { OrderStatus } from "../types/type";

/** Same status values as the order list API filter (`status` query param). */
export const ORDER_LIST_STATUS_FILTERS: OrderStatus[] = [
  "APPROVED",
  "PROCESSING",
  "PENDING_ALLOCATION",
  "ALLOCATED",
  "ACCEPTED",
  "PRINTED",
  "REJECTED",
  "DRIVER_ALLOCATED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "ATTEMPTED",
  "CANCELLED",
];

export function formatOrderStatusTabLabel(status: string): string {
  return status
    .split("_")
    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(" ");
}
