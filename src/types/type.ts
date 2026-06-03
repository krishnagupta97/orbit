/**
 * Common types used across the application
 */

/**
 * Status configuration for badge styling
 */
export interface StatusConfig {
  bg: string;
  text: string;
  border: string;
}

/**
 * Payment status values
 */
export type PaymentStatus = "pending" | "failed" | "success" | "captured";

/**
 * Order status values
 */
export type OrderStatus =
  | "PENDING_ALLOCATION"
  | "ALLOCATED"
  | "ACCEPTED"
  | "APPROVED"
  | "PRINTED"
  | "PROCESSING"
  | "REJECTED"
  | "DRIVER_ALLOCATED"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "ATTEMPTED"
  | "CANCELLED";
