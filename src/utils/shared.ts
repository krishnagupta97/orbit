import { type ReactNode, createElement } from "react";
import {
  PAYMENT_STATUS_CONFIG,
  DEFAULT_PAYMENT_STATUS_CONFIG,
  ORDER_STATUS_CONFIG,
  DEFAULT_ORDER_STATUS_CONFIG,
} from "../constants/status";
import type { PaymentStatus, OrderStatus } from "../types/type";

//Format date to readable string
export const formatDate = (
  date?: Date | string | null,
  includeTime = false,
): string => {
  if (date == null || String(date).trim() === "") return "-";
  const resolvedDate = typeof date === "string" ? new Date(date) : date;
  if (Number.isNaN(resolvedDate.getTime())) return "-";

  return includeTime
    ? resolvedDate.toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : resolvedDate.toLocaleDateString();
};

export const formatCurrencyAmount = (
  currencyCode?: string | null,
  value?: number,
): string => {
  if (value === undefined || value === null || Number.isNaN(Number(value))) {
    return "-";
  }

  const formattedValue = Number(value).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const resolvedCurrencyCode = currencyCode?.trim() ?? "";

  return resolvedCurrencyCode
    ? `${resolvedCurrencyCode} ${formattedValue}`
    : formattedValue;
};

export type StatusBadgeOptions = {
  compact?: boolean;
};

// Get payment status badge component
export const getPaymentStatusBadge = (
  paymentStatus?: string,
  options?: StatusBadgeOptions,
): ReactNode => {
  const compact = options?.compact;

  if (!paymentStatus?.trim()) {
    return createElement(
      "span",
      {
        className: compact
          ? "text-gray-400 italic text-[10px]"
          : "text-gray-400 italic",
      },
      "N/A",
    );
  }

  const status = paymentStatus.toLowerCase().trim() as PaymentStatus;
  const config = PAYMENT_STATUS_CONFIG[status] || DEFAULT_PAYMENT_STATUS_CONFIG;

  const sizeClass = compact
    ? "px-1 py-0.5 rounded text-[10px] leading-tight font-medium"
    : "px-2.5 py-1 rounded-md text-sm font-medium";

  return createElement(
    "span",
    {
      className: `inline-flex items-center max-w-full whitespace-nowrap capitalize border ${sizeClass} ${config.bg} ${config.text} ${config.border}`,
    },
    paymentStatus,
  );
};

// Admin refunds are only valid after capture; compares case-insensitively.
export const isPaymentStatusCaptured = (
  paymentStatus?: string | null,
): boolean => paymentStatus?.trim().toLowerCase() === "captured";

/** Pending payment — admin may mark captured from order details when applicable. */
export const isPaymentStatusPending = (
  paymentStatus?: string | null,
): boolean => paymentStatus?.trim().toLowerCase() === "pending";

// Get order status badge component
export const getOrderStatusBadge = (
  status?: string | null,
  options?: StatusBadgeOptions,
): ReactNode => {
  const compact = options?.compact;

  if (!status) {
    const naClass = compact
      ? "inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-tight border bg-gray-50 text-gray-700 border-gray-200"
      : "inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border bg-gray-50 text-gray-700 border-gray-200 shadow-sm";

    return createElement("span", { className: naClass }, "N/A");
  }

  const orderStatus = status as OrderStatus;
  const config =
    ORDER_STATUS_CONFIG[orderStatus] || DEFAULT_ORDER_STATUS_CONFIG;

  const sizeClass = compact
    ? "px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-tight border shadow-none"
    : "px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border shadow-sm";

  return createElement(
    "span",
    {
      className: `inline-flex items-center max-w-full whitespace-nowrap ${sizeClass} ${config.bg} ${config.text} ${config.border}`,
    },
    status.replace(/_/g, " "),
  );
};
