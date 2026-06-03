import type { StatusConfig, PaymentStatus, OrderStatus } from "../types/type";

/**
 * Payment status configuration
 */
export const PAYMENT_STATUS_CONFIG: Record<PaymentStatus, StatusConfig> = {
  pending: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
  },
  failed: {
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
  },
  success: {
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
  },
  captured: {
    bg: "bg-emerald-50",
    text: "text-emerald-800",
    border: "border-emerald-200",
  },
};

/**
 * Default payment status configuration for unknown statuses
 */
export const DEFAULT_PAYMENT_STATUS_CONFIG: StatusConfig = {
  bg: "bg-gray-50",
  text: "text-gray-700",
  border: "border-gray-200",
};

/**
 * Order status configuration
 */
export const ORDER_STATUS_CONFIG: Record<OrderStatus, StatusConfig> = {
  PENDING_ALLOCATION: {
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
  },
  ALLOCATED: {
    bg: "bg-teal-50",
    text: "text-teal-700",
    border: "border-teal-200",
  },
  ACCEPTED: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
  },
  APPROVED: {
    bg: "bg-violet-50",
    text: "text-violet-800",
    border: "border-violet-200",
  },
  PRINTED: {
    bg: "bg-indigo-50",
    text: "text-indigo-800",
    border: "border-indigo-200",
  },
  PROCESSING: {
    bg: "bg-cyan-50",
    text: "text-cyan-800",
    border: "border-cyan-200",
  },
  REJECTED: {
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
  },
  DRIVER_ALLOCATED: {
    bg: "bg-sky-50",
    text: "text-sky-700",
    border: "border-sky-200",
  },
  OUT_FOR_DELIVERY: {
    bg: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
  },
  DELIVERED: {
    bg: "bg-green-50",
    text: "text-green-700",
    border: "border-green-200",
  },
  ATTEMPTED: {
    bg: "bg-orange-50",
    text: "text-orange-700",
    border: "border-orange-200",
  },
  CANCELLED: {
    bg: "bg-red-50",
    text: "text-red-700",
    border: "border-red-200",
  },
};

/**
 * Default order status configuration for unknown statuses
 */
export const DEFAULT_ORDER_STATUS_CONFIG: StatusConfig = {
  bg: "bg-gray-50",
  text: "text-gray-700",
  border: "border-gray-200",
};
