export type LeadType =
  | "CART_ABANDONED"
  | "PAYMENT_NOT_INITIATED"
  | "PAYMENT_NOT_CONFIRMED";

export interface LeadSenderInfo {
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  dialCode?: string | null;
  isHidden?: boolean | null;
}

export interface LeadRow {
  id?: string | null;
  abandonedAt?: string | null;
  updatedAt?: string | null;
  cartId?: number | null;
  cartStatus?: string | null;
  customerId?: string | null;
  customerName?: string | null;
  email?: string | null;
  phone?: string | null;
  dialCode?: string | null;
  type?: LeadType | null;
  orderHash?: string | null;
  totalPrice?: number | null;
  currencyCode?: string | null;
  senderInfo?: LeadSenderInfo | null;
}

export interface LeadsPagedResponse {
  data: LeadRow[];
  hasNext?: boolean;
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  totalsByType?: LeadTotalsByType;
}

export type LeadTotalsByType = Record<LeadType, number>;

export type LeadDateMode = "single" | "range";

export interface LeadListFilters {
  page: number;
  size: number;
  type: LeadType | "all";
  cartStatus: string;
  dateMode: LeadDateMode;
  fromDate: string | null;
  toDate: string | null;
}

export interface LeadDateModeToggleProps {
  mode: LeadDateMode;
  onChange: (mode: LeadDateMode) => void;
}

export interface LeadDatePickerPillProps {
  mode: LeadDateMode;
  fromMs: number;
  toMs: number;
  onChange: (fromMs: number, toMs: number) => void;
}

export type PhoneLineFormatter = (
  dialCode: string | null | undefined,
  phone: string | null | undefined,
) => string;

export interface LeadListProps {
  leads: LeadRow[];
  onOpen: (cartId: number, userId: string) => void;
  phoneLine: PhoneLineFormatter;
}
