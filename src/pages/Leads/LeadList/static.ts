import type { SelectOption } from "../../../components/Selector/type";
import type { LeadTotalsByType, LeadType } from "./type";

export const DASH = "—";

export const ALL_LEAD_TYPES = "all";

export const DATE_MODE_PARAM = "dateMode";
export const ALL_CART_STATUS = "ALL";
export const DEFAULT_CART_STATUS = "ACTIVE";

export const LEAD_TYPES = [
  "CART_ABANDONED",
  "PAYMENT_NOT_INITIATED",
  "PAYMENT_NOT_CONFIRMED",
] as const satisfies readonly LeadType[];

export const EMPTY_TOTALS_BY_TYPE: LeadTotalsByType = {
  CART_ABANDONED: 0,
  PAYMENT_NOT_INITIATED: 0,
  PAYMENT_NOT_CONFIRMED: 0,
};

export const LEAD_TYPE_BADGE_CONFIG: Record<
  LeadType,
  {
    label: string;
    className: string;
  }
> = {
  CART_ABANDONED: {
    label: "ABC",
    className: "bg-orange-50 text-orange-700 ring-orange-200/80",
  },
  PAYMENT_NOT_INITIATED: {
    label: "PNI",
    className: "bg-blue-50 text-blue-700 ring-blue-200/80",
  },
  PAYMENT_NOT_CONFIRMED: {
    label: "PNC",
    className: "bg-red-50 text-red-700 ring-red-200/80",
  },
};

export const CART_STATUS_OPTIONS = [
  { value: ALL_CART_STATUS, label: "All statuses" },
  { value: "ACTIVE", label: "Active" },
  { value: "ABANDONED", label: "Abandoned" },
  { value: "CONVERTED", label: "Converted" },
  { value: "EXPIRED", label: "Expired" },
] as const satisfies readonly SelectOption<string>[];
