import type { SelectOption } from "../../../components/Selector/type";
import type {
  AdminOrderPaymentStatus,
  PriceSummaryDifferenceVariant,
} from "./type";

export const PARTIAL_REFUND_ENABLED = true;

export const CAPTURED_PAYMENT_STATUS: AdminOrderPaymentStatus = "CAPTURED";

export const CHANGE_PAYMENT_STATUS_FORM_ID = "change-payment-status-form";

export const PAYMENT_STATUS_OPTIONS: SelectOption<AdminOrderPaymentStatus>[] = [
  { value: CAPTURED_PAYMENT_STATUS, label: "Captured (CAPTURED)" },
  // { value: "PENDING", label: "Pending (PENDING)" },
];

export const PRICE_SUMMARY_DIFFERENCE_CONFIG: Record<
  PriceSummaryDifferenceVariant,
  {
    textTone: string;
    stripBg: string;
    summaryText: string;
  }
> = {
  due: {
    textTone: "text-red-700",
    stripBg: "bg-gradient-to-r from-red-50 via-rose-50/95 to-red-50/80",
    summaryText:
      "Payments are short of the order total (positive balance - due).",
  },
  credit: {
    textTone: "text-green-700",
    stripBg:
      "bg-gradient-to-r from-emerald-50 via-green-50/95 to-emerald-50/80",
    summaryText:
      "Payments exceed the order total (negative balance - refund).",
  },
  settled: {
    textTone: "text-slate-700",
    stripBg: "bg-gradient-to-r from-sky-50 via-blue-50/90 to-sky-50/85",
    summaryText: "Paid balance matches the order total (no difference).",
  },
};
