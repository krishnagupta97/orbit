import type { LeadDetailsLeadType } from "./type";

export const LEAD_ALREADY_CONVERTED_ERROR_CODE = "ORDER_NOT_FOUND";

export const LEAD_TYPE_HEADER_CONFIG: Record<
  LeadDetailsLeadType,
  {
    label: string;
    showOrderHash: boolean;
  }
> = {
  CART_ABANDONED: {
    label: "ABC",
    showOrderHash: false,
  },
  PAYMENT_NOT_INITIATED: {
    label: "PNI",
    showOrderHash: true,
  },
  PAYMENT_NOT_CONFIRMED: {
    label: "PNC",
    showOrderHash: true,
  },
};

export type TimeGroupIconName = "moon" | "sun" | "sunrise";

export const TIME_GROUP_ICON_CONFIG: Array<{
  keywords: string[];
  icon: TimeGroupIconName;
  className: string;
}> = [
  {
    keywords: ["NIGHT", "MIDNIGHT"],
    icon: "moon",
    className: "size-4 text-slate-500",
  },
  {
    keywords: ["MORNING", "EARLY"],
    icon: "sunrise",
    className: "size-4 text-amber-600",
  },
  {
    keywords: ["AFTERNOON", "EVENING"],
    icon: "sun",
    className: "size-4 text-amber-500",
  },
];

export const DEFAULT_TIME_GROUP_ICON_CONFIG: {
  icon: TimeGroupIconName;
  className: string;
} = {
  icon: "sun",
  className: "size-4 text-slate-400",
};
