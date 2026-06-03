import type { ButtonVariant } from "../../../components/Button/type";
import type { ReactNode } from "react";

export interface OrderListFilters {
  q: string;
  status: string;
  page: number;
  size: number;
  dateFrom: string | null;
  dateTo: string | null;
}

export interface DeliveryAddress {
  formattedArea?: string;
  label?: string;
  first_name?: string;
  last_name?: string;
  address1?: string;
  address2?: string;
  city?: string;
  country?: string;
  phone?: string;
  name?: string;
  company?: string;
  country_code?: string;
}

export interface SenderInfo {
  name?: string;
  dialCode?: string;
  phone?: string;
  email?: string;
  isHidden?: boolean | null;
}

export interface LinePersonalizedDetails {
  images?: string[];
  text?: string[];
}

export interface PriceBreakup {
  subtotal: number;
  discountTotal?: number;
  taxTotal?: number;
  shippingTotal?: number;
  grandTotal?: number;
}

export interface MessageCardInfo {
  message?: string | null;
  senderName?: string | null;
  receiverName?: string | null;
}

export interface OrderLineAddon {
  productId?: string;
  productName?: string;
  quantity?: number;
  unitPrice?: number;
  lineTotal?: number;
  imageUrl?: string;
  sku?: string;
}

export interface OrderListLineItem {
  sku?: string;
  productId?: string;
  productName?: string;
  quantity?: number;
  unitPrice?: number;
  lineTotal?: number;
  imageUrl?: string;
  orderItemId?: number;
  addOns?: OrderLineAddon[];
  personalizedDetails?: LinePersonalizedDetails | null;
}

export interface OrderSourceTag {
  name: string;
  value: string;
  reason?: string | null;
}

export interface DriverDetails {
  id?: string;
  name?: string;
  phone?: string;
}

export interface OrderGroupResponse {
  orderId: number;
  oldShopifyNo?: string;
  countryCode: string;
  currencyCode: string;
  paymentStatus?: string;
  orderStatus?: string;
  deliveryStatus?: string;
  source?: string;
  sourceTag?: OrderSourceTag | null;
  customerType?: string;
  priceBreakup: PriceBreakup;
  differenceAmount?: number | null;
  isGift?: boolean;
  messageCardInfo?: MessageCardInfo | null;
  senderInfo?: SenderInfo;
  internalNote?: string | null;
  specialInstructions?: string;
  deliveryDate?: string;
  timeSlotId?: string;
  timeSlotDisplay?: string;
  shippingMethodId?: string;
  shippingMethod?: string;
  shippingCost?: number;
  recipientName?: string;
  recipientPhone?: string;
  deliveryAddress?: DeliveryAddress;
  city?: string;
  vendorId?: string;
  vendorName?: string;
  driverDetails?: DriverDetails | null;
  qualityCheck?: string | null;
  deliveryProof?: string | null;
  fulfillmentId?: number;
  createdAt?: string | number;
  updatedAt?: string | number;
  items?: OrderListLineItem[];
  promoCode?: string | null;
}

export interface PagedResponse<T> {
  data: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  hasNext: boolean;
}

export type AdminOrdersBatchAction =
  | "ASSIGN_VENDOR"
  | "ACCEPT"
  | "MARK_PRINTED"
  | "REJECT"
  | "ASSIGN_DRIVER"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "ATTEMPTED"
  | "CANCEL";

export interface AdminOrdersBatchUpdateRequest {
  action: AdminOrdersBatchAction;
  orderIds: number[];
  vendorId?: string;
  vendorName?: string;
  driverId?: string;
  reason?: string;
  deliveryProof?: string;
}

export type OrderBatchReasonModalAction = Extract<
  AdminOrdersBatchAction,
  "REJECT" | "CANCEL" | "ATTEMPTED"
>;

export type OrderBatchStatusMenuModalState =
  | { type: "vendor" }
  | { type: "driver" }
  | { type: "reason"; action: OrderBatchReasonModalAction }
  | { type: "proof" };

export interface OrderBatchStatusMenuConfirmState {
  title: string;
  message: string;
  body: AdminOrdersBatchUpdateRequest;
}

export interface OrderBatchStatusMenuProps {
  selectedOrderIds: ReadonlySet<number>;
  onCompleted: () => void;
  triggerLabel?: string;
  triggerClassName?: string;
  triggerVariant?: ButtonVariant;
}

export interface PartnerOrdersDriver {
  driverId: string;
  name: string;
  phone: string;
  status: string;
  email?: string | null;
}

export interface PartnerOrdersDriversApiResponse {
  success: boolean;
  data?: PartnerOrdersDriver[];
  errorCode?: string | null;
  message?: string | null;
}

export interface OrderBatchVendorModalProps {
  open: boolean;
  saving: boolean;
  onClose: () => void;
  orderIds: number[];
  onSubmit: (vendorId: string) => void | Promise<void>;
}

export interface OrderBatchDriverModalProps {
  open: boolean;
  saving: boolean;
  onClose: () => void;
  orderIds: number[];
  onSubmit: (driverId: string) => void | Promise<void>;
}

export interface OrderBatchReasonModalProps {
  open: boolean;
  action: OrderBatchReasonModalAction;
  saving: boolean;
  onClose: () => void;
  orderIds: number[];
  onSubmit: (
    action: OrderBatchReasonModalAction,
    reason: string,
  ) => void | Promise<void>;
}

export interface OrderBatchProofModalProps {
  open: boolean;
  saving: boolean;
  onClose: () => void;
  orderIds: number[];
  onSubmit: (deliveryProof: string) => void | Promise<void>;
}

export interface CustomOrderListingProps {
  data: OrderGroupResponse[];
  loading?: boolean;
  onRowClick?: (record: OrderGroupResponse) => void;
  formatDeliveryDate: (deliveryDate?: string) => string;
  getPaymentStatusBadge: (
    paymentStatus?: string,
    options?: { compact?: boolean },
  ) => React.ReactNode;
  getOrderStatusBadge: (
    orderStatus?: string | null,
    options?: { compact?: boolean },
  ) => React.ReactNode;
  selectedOrderIds: ReadonlySet<number>;
  onToggleSelectAll: (checked: boolean) => void;
  onToggleRow: (orderId: number, checked: boolean) => void;
}

export interface MobileFieldProps {
  label: string;
  children: ReactNode;
  spanFull?: boolean;
  interactive?: boolean;
}

export interface MobileOrderCardProps {
  order: OrderGroupResponse;
  checked: boolean;
  onToggleCheck: (checked: boolean) => void;
  onOpen?: () => void;
  formatDeliveryDate: (deliveryDate?: string) => string;
  getPaymentStatusBadge: (
    paymentStatus?: string,
    options?: { compact?: boolean },
  ) => ReactNode;
  getOrderStatusBadge: (
    deliveryStatus?: string | null,
    options?: { compact?: boolean },
  ) => ReactNode;
}
