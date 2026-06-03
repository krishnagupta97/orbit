import type { ReactNode } from "react";
import type {
  OrderListLineItem,
  OrderGroupResponse,
  MessageCardInfo,
  LinePersonalizedDetails,
} from "../OrderList/type";
export type {
  OrderGroupResponse,
  OrderListLineItem,
  MessageCardInfo,
  OrderSourceTag,
  LinePersonalizedDetails,
} from "../OrderList/type";

export interface OrderDetailsApiResponse {
  success?: boolean;
  data?: OrderGroupResponse;
}

export interface OrderTimelineEntry {
  action?: string;
  actorId?: string;
  actorName?: string;
  actorType?: string;
  category?: string;
  details?: string;
  epochMillis: number;
  event: string;
  previousState?: string;
  timestamp: string;
}

export interface OrderTimelineApiResponse {
  success?: boolean;
  data?: OrderTimelineEntry[];
  message?: string | null;
  errorCode?: string | null;
}

export interface OrderTimelineCardProps {
  entries: OrderTimelineEntry[];
  loading: boolean;
  error: string | null;
  onRetry?: () => void;
}

export interface DeliveryPatch {
  date?: string;
  slotId?: string;
  slotDisplay?: string;
  shipmentMethodId?: string;
  shipmentMethodName?: string;
  vendorId?: string;
}

export interface AddressPatch {
  address?: string;
  city?: string;
  contactPhone?: string;
  firstName?: string;
  lastName?: string;
}

export interface GeoCity {
  geoId: string;
  type?: string;
  status?: string;
  countryCode?: string;
  name: string;
  parentGeoId?: string;
  is_now?: boolean;
}

export interface SenderPatch {
  name?: string;
  dialCode?: string;
  phone?: string;
  email?: string;
}

export interface MessageCardInfoPatch {
  message?: string;
  senderName?: string | null;
  receiverName?: string | null;
}

export interface AddonLineRequest {
  productId: string;
  quantity: number;
  variantId?: string;
  sku?: string;
  productCatalogId?: string;
  itemType?: string;
  selectedAmount?: number;
  personalizedDetailMap?: Record<string, unknown>;
  attributes?: Record<string, unknown>;
  comments?: string;
}

export interface OrderEditLineRequest {
  orderItemId?: number;
  productId?: string;
  quantity?: number;
  variantId?: string;
  sku?: string;
  productCatalogId?: string;
  itemType?: string;
  parentProductId?: string;
  personalizedDetailMap?: Record<string, unknown>;
  selectedAmount?: number;
  vendorId?: string;
  shipmentMethodId?: string;
  geoId?: string;
  requestedDeliveryDate?: string;
  timeSlotId?: string;
  timeSlotDisplay?: string;
  attributes?: Record<string, unknown>;
  comments?: string;
  responseType?: string;
  groupKey?: string;
  serviceability?: Record<string, unknown>;
  addons?: AddonLineRequest[];
}

export interface SourceTagPatch {
  name: string;
  value: string;
  reason?: string;
}

export interface OrderEditRequest {
  delivery?: DeliveryPatch;
  address?: AddressPatch;
  sender?: SenderPatch;
  messageCardInfo?: MessageCardInfoPatch;
  internalNote?: string;
  specialInstructions?: string;
  tags?: string[];
  lines?: OrderEditLineRequest[];
  sourceTag?: SourceTagPatch;
  couponCode?: string;
  action?: "REMOVE_PROMO";
  paymentStatus?: string;
}

export interface DeliveryState {
  date?: string;
  slotId?: string;
  slotDisplay?: string;
  shipmentMethodId?: string;
}

export interface LineState {
  orderItemId?: number;
  productId?: string;
  type?: string;
  qty?: number;
  unitPrice?: number;
  lineTotal?: number;
  parentProductId?: string;
  personalizedDetailMap?: Record<string, unknown>;
}

export interface DetailedPriceBreakupDto {
  subTotal?: number;
  deliveryCharge?: number;
  discount?: number;
  couponDiscount?: number;
  tax?: number;
  total?: number;
}

export type PaymentDeltaType =
  | "NO_CHANGE"
  | "ADDITIONAL_PAYMENT_REQUIRED"
  | "REFUND_PENDING";

export interface PaymentAdjustmentDto {
  originalTotal?: number;
  currentTotal?: number;
  deltaAmount?: number;
  deltaType?: PaymentDeltaType;
  currency?: string;
}

export interface OrderEditResponse {
  meOrderId?: number;
  orderId?: string;
  status?: string;
  delivery?: DeliveryState;
  lines?: LineState[];
  priceBreakup?: DetailedPriceBreakupDto;
  paymentAdjustment?: PaymentAdjustmentDto;
  lastEditedBy?: string;
  lastEditedAt?: number;
  editCount?: number;
  tags?: string[];
}

export interface OrderEditApiResponse {
  success?: boolean;
  data?: OrderEditResponse;
  message?: string;
  errorCode?: string;
}

// ——— OrderDetails page & section UI ———

export type EditSection =
  | "delivery"
  | "address"
  | "sender"
  | "gift"
  | "special"
  | "lines"
  | "sourceTag"
  | null;

export interface SectionEditTriggerProps {
  label: string;
  onClick: () => void;
}

export interface EmptyNoteProps {
  children: string;
}

export interface SectionCardProps {
  icon?: ReactNode;
  title: string;
  headerAction?: ReactNode;
  children: ReactNode;
}

export interface DetailRowProps {
  label: string;
  value: ReactNode;
}

export interface MetadataCardProps {
  source?: string | null;
  customerType?: string | null;
  sourceTagName?: string | null;
  sourceTagReason?: string | null;
  headerAction?: ReactNode;
}

export interface DeliveryCaptureImagesCardProps {
  qualityCheckUrl?: string | null;
  deliveryProofUrl?: string | null;
}

export interface OrderSummaryCardProps {
  orderId: number;
  oldShopifyNo?: string;
  countryCode?: string;
  createdAt?: string | number | null;
  updatedAt?: string | number | null;
  paymentStatusBadge: ReactNode;
  orderStatusBadge: ReactNode | null;
  actions?: ReactNode;
}

export interface PaymentRefundApiResponse {
  success?: boolean;
  message?: string;
  errorCode?: string;
}

export interface OrderPaymentLinkLineItem {
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
  total: number;
  description?: string;
}

export interface OrderPaymentLinkTotals {
  subtotal: number;
  taxes: number;
  total: number;
}

export interface OrderPaymentLinkData {
  paymentLinkId: string;
  url: string;
  status: string;
  currency: string;
  quantityType: string;
  items: OrderPaymentLinkLineItem[];
  totals: OrderPaymentLinkTotals;
  intentId: string;
}

export interface OrderPaymentLinkApiResponse {
  success?: boolean;
  data?: OrderPaymentLinkData | null;
  message?: string | null;
  errorCode?: string | null;
}

export interface ChangePaymentStatusModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPaymentStatus?: string | null;
  onSave: (body: OrderEditRequest) => Promise<boolean>;
  saving: boolean;
}

export type AdminOrderPaymentStatus = "CAPTURED";

export interface PaymentLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: number;
  currencyCode: string;
  /** Shown on the confirm step (e.g. formatted difference still due). */
  amountDueFormatted: string;
  countryCode?: string | null;
  onSuccess: () => void | Promise<void> | Promise<boolean>;
}

export type PaymentLinkModalPhase = "confirm" | "link";

export interface RefundOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: number;
  grandTotal: number;
  /** When set (e.g. negative `differenceAmount`), caps refund at this amount instead of grand total. */
  refundCap?: number;
  currencyCode: string;
  countryCode?: string | null;
  onRefunded: () => void | Promise<void> | Promise<boolean>;
}

export type RefundMode = "full" | "partial" | null;

export interface DeliveryShippingCardProps {
  deliveryDate?: string | null;
  timeSlotDisplay?: string | null;
  shippingMethod?: string | null;
  shippingCostFormatted: string;
  headerAction?: ReactNode;
}

export interface AvailableSlotEntry {
  timeSlotId: string;
  displayText: string;
  startTime: string;
  endTime: string;
  available: boolean;
  earliestForDay?: boolean;
  costDisplay: string;
}

export interface AvailableTimeGroup {
  imageUrl?: string | null;
  timeOfDayId?: string;
  title: string;
  slots: AvailableSlotEntry[];
}

export interface AvailableScheduledSlot {
  methodTypeId: string;
  priority: number;
  shipmentMethodId: string;
  shipmentMethodName: string;
  vendorId: string;
  timeGroups: AvailableTimeGroup[];
}

export interface AvailableTimeSlotsData {
  currency?: string;
  deliveryDate: string;
  geoId?: string;
  groupKey?: string;
  serviceable: boolean;
  scheduledSlots: AvailableScheduledSlot[];
}

export interface AvailableTimeSlotsApiResponse {
  success: boolean;
  data?: AvailableTimeSlotsData;
  errorCode?: string | null;
  message?: string | null;
}

export interface RecipientAddressCardProps {
  recipientName?: string | null;
  recipientPhone?: string | null;
  city?: string | null;
  addressLines: string[];
  headerAction?: ReactNode;
}

export interface CustomerSenderCardProps {
  senderName?: string | null;
  senderDialCode?: string | null;
  senderPhone?: string | null;
  senderEmail?: string | null;
  senderIsHidden?: boolean | null;
  headerAction?: ReactNode;
}

export interface GiftCardProps {
  messageCardInfo: MessageCardInfo | null | undefined;
  headerAction?: ReactNode;
}

export interface SpecialInstructionsCardProps {
  text: string;
  headerAction?: ReactNode;
}

export type LineItemsFormatMoney = (value?: number) => string;

export interface LineThumbProps {
  imageUrl?: string;
  compact?: boolean;
}

export interface LineItemTotalsProps {
  quantity?: number;
  unitPrice?: number;
  lineTotal?: number;
  formatMoney: LineItemsFormatMoney;
  compact?: boolean;
}

export interface LineItemPersonalizationBlockProps {
  personalizedDetails?: LinePersonalizedDetails | null;
  onEdit?: () => void;
}

export interface LineItemsCardProps {
  itemCount: number;
  lines: OrderListLineItem[];
  formatMoney: LineItemsFormatMoney;
  headerAction?: ReactNode;
  onEditPersonalization?: (lineIndex: number) => void;
}

export interface EditPersonalizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  allLines: OrderListLineItem[];
  lineIndex: number;
  onSave: (body: OrderEditRequest) => Promise<boolean>;
  saving: boolean;
}

export interface VendorCardProps {
  vendorName?: string | null;
  vendorId?: string | null;
}

export interface DriverDetailsCardProps {
  name?: string | null;
  phone?: string | null;
}

export type PriceSummaryDifferenceVariant = "due" | "credit" | "settled";

export interface PriceSummaryCardProps {
  subtotalFormatted: string;
  discountFormatted: string;
  taxFormatted: string;
  shippingFormatted: string;
  grandTotalFormatted: string;
  differenceLine?: {
    formatted: string;
    caption: string;
    variant: PriceSummaryDifferenceVariant;
  } | null;
}

export interface OrderCouponCardProps {
  orderId: number;
  promoCode?: string | null;
  onApplied: () => Promise<boolean>;
}

export interface InternalNoteCardProps {
  internalNote?: string | null;
  saving: boolean;
  onSave: (body: OrderEditRequest) => Promise<boolean>;
}

export interface InternalNoteFormSectionProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export interface OrderEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: OrderGroupResponse;
  saving: boolean;
  onSave: (body: OrderEditRequest) => Promise<boolean>;
}

export type EditDeliveryModalProps = OrderEditModalProps;
export type EditAddressModalProps = OrderEditModalProps;
export type EditSenderModalProps = OrderEditModalProps;
export type EditGiftModalProps = OrderEditModalProps;
export type EditSpecialInstructionsModalProps = OrderEditModalProps;
export type EditSourceTagModalProps = OrderEditModalProps;

// ——— Edit line items modal ———

export type ProductTypeParam = "MAIN" | "ADDON";

export interface AutosuggestProduct {
  productId: string;
  sku?: string;
  productName?: { en?: string; ar?: string };
  smallImageUrl?: string;
  price?: number;
  currency?: string;
  type?: string;
}

export interface AdminProductsAutosuggestApiResponse {
  success: boolean;
  data: {
    products: AutosuggestProduct[];
    total: number;
  };
}

export interface ProductThumbProps {
  src?: string;
  compact?: boolean;
}

export interface AutosuggestFieldProps {
  productType: ProductTypeParam;
  label: string;
  placeholder: string;
  disabled?: boolean;
  onProductSelect: (product: AutosuggestProduct) => void;
}

export interface EditLineItemsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lines: OrderListLineItem[];
  currencyCode?: string;
  saving: boolean;
  onSave: (body: OrderEditRequest) => Promise<boolean>;
  initialInternalNote?: string | null;
}
