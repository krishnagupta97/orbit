export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  message?: string | null;
  code?: string | null;
  errorCode?: string | null;
}

export interface ApiErrorLike extends Error {
  code?: string;
  errorCode?: string;
}

export interface LeadDetailsLoadError {
  code: string | null;
  message: string;
}

export interface PriceBreakup {
  subtotal?: number;
  discountTotal?: number;
  taxTotal?: number;
  shippingTotal?: number;
  grandTotal?: number;
  couponCode?: string | null;
}

export interface SenderInfo {
  name?: string;
  email?: string;
  phone?: string;
  dialCode?: string;
}

export interface MessageCardInfo {
  message?: string;
}

export interface DeliveryAddress {
  addressId?: number;
  label?: string;
  line1?: string;
  city?: string;
  geoId?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  contactPhone?: string;
  dialCode?: string;
  countryCode?: string;
  country?: string;
  address1?: string;
  address2?: string;
  address3?: string;
  address4?: string;
  type?: string;
}

export interface StructuredDeliveryAddressPut {
  type: "STRUCTURED";
  userId: string;
  geoId: string;
  firstName: string;
  lastName: string;
  contactPhone: string;
  dialCode: string;
  label: string;
  address1: string;
  address2: string;
  city: string;
}

export type LeadDetailsRouteParams = Record<"cartId", string | undefined>;

export type PromoAction = "APPLY" | "REMOVE";

export interface PromoActionRequest {
  userId: string;
  geoId: string;
  promoAction: PromoAction;
  promoCode?: string;
}

export interface CartLineItem {
  sequenceNumber: number;
  productId: string;
  sku: string;
  productName: string;
  quantity: number;
  unitPrice?: number;
  lineTotal?: number;
  totalPrice?: number;
  discountAmount?: number;
  serviceable?: boolean;
  geoId?: string;
  smallImgUrl?: string;
  slug?: string;
  variantId?: string | number | null;
  itemType?: string;
  parentProductId?: string | number | null;
  personalizedDetailMap?: unknown;
  personalizedDetails?: unknown;
  comments?: unknown;
  vendorId?: string;
  shipmentMethodId?: string;
  requestedDeliveryDate?: string;
  timeSlotId?: string;
  timeSlotDisplay?: string;
  attributes?: Record<string, unknown>;
}

export interface LineItemDeleteTarget {
  item: CartLineItem;
  title: string;
}

export interface ItemGroup {
  groupKey?: string;
  items?: CartLineItem[];
  shipmentMethodName?: string;
  timeSlotDisplay?: string;
  estimatedDeliveryDate?: string;
  timeSlotId?: string;
  shipmentMethodId?: string;
  vendorId?: string;
  deliveryCharges?: number;
  groupShipping?: number;
  isServiceable?: boolean;
  notServiceableReason?: string;
  notServiceableMessage?: string;
}

export type LeadDetailsLeadType =
  | "CART_ABANDONED"
  | "PAYMENT_NOT_INITIATED"
  | "PAYMENT_NOT_CONFIRMED";

export interface CartResponse {
  cartId?: number;
  cartStatus?: string;
  type?: LeadDetailsLeadType | null;
  orderHash?: string | null;
  itemCount?: number;
  addOnItemCount?: number;
  serviceableItemCount?: number;
  notServiceableItemCount?: number;
  priceBreakup?: PriceBreakup;
  itemGroups?: ItemGroup[];
  groupingSummary?: unknown;
  addressId?: number | null;
  deliveryAddress?: DeliveryAddress | null;
  isGift?: boolean;
  senderInfo?: SenderInfo | null;
  keepSecret?: boolean;
  messageCardInfo?: MessageCardInfo | null;
  recommendedPromos?: unknown[];
  totalPromoCount?: number;
  specialInstructions?: string | null;
  salesChannel?: string;
  currencyCode?: string;
  languageCode?: string;
  metadata?: Record<string, unknown>;
  empty?: boolean;
  createdAt?: number;
  updatedAt?: number;
  expiresAt?: number;
}

export interface ServiceabilityPayload {
  deliveryDate?: string;
  shipmentMethodId?: string;
  timeSlotId?: string;
  timeSlotDisplay?: string;
  vendorId?: string;
  shipmentMethodName?: string;
  vendorName?: string;
  leadTimeMins?: number | null;
}

export type PlaceOrderPaymentMethod = "COD" | "ONLINE";

export interface LeadPageHeaderProps {
  cartId: number | undefined;
  itemCount: number;
  cartStatus?: string;
  type?: LeadDetailsLeadType | null;
  orderHash?: string | null;
  customerId: string;
  salesChannel?: string;
}

export interface DeliveryNotesCardProps {
  isOpen: boolean;
  notes: string;
  onToggle: () => void;
  onChange: (notes: string) => void;
}

export interface CouponInlineCardProps {
  promoCode: string;
  appliedCouponCode?: string | null;
  onPromoCodeChange: (promoCode: string) => void;
  onApply: () => void;
  onRemove: () => void;
  busy: boolean;
}

export interface FinancialSummaryCardProps {
  priceBreakup: PriceBreakup | undefined;
  currencyCode: string;
  expandedDefault?: boolean;
}

export interface DeliveryDetailsCardProps {
  itemGroups: ItemGroup[] | undefined;
  userId: string;
  geoId: string;
  currencyCode: string;
  onCartUpdated: (cart: CartResponse) => void;
  onChangeDelivery: (group: ItemGroup) => void;
}

export interface RemoveLineItemConfirmDialogProps {
  target: LineItemDeleteTarget | null;
  busy: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export interface DateListEntry {
  date: string;
  dateKey: string;
  dayName: string;
  recommended: boolean;
  availableSlotsCount: number;
}

export interface AvailableDatesResponse {
  geoId: string;
  instantDelivery: boolean;
  serviceable: boolean;
  notServiceableReason?: string | null;
  dates: DateListEntry[];
}

export interface ScheduledSlotRow {
  timeSlotId: string;
  displayText: string;
  costDisplay?: string;
  available: boolean;
  blockReason?: string | null;
}

export interface TimeGroupRow {
  timeOfDayId?: string;
  title: string;
  imageUrl?: string;
  slots: ScheduledSlotRow[];
}

export interface ScheduledMethodRow {
  shipmentMethodId: string;
  shipmentMethodName: string;
  methodTypeId: string;
  priority?: number;
  vendorId?: string;
  timeGroups: TimeGroupRow[];
}

export interface AvailableTimeSlotsResponse {
  deliveryDate: string;
  geoId: string;
  groupKey: string;
  serviceable: boolean;
  notServiceableReason?: string | null;
  instantDelivery: boolean;
  currency: string | null;
  scheduledSlots: ScheduledMethodRow[];
}

export interface DeliverySelectionState {
  shipmentMethodId: string;
  timeSlotId: string | null;
}

export interface DeliveryPreferenceModalProps {
  open: boolean;
  onClose: () => void;
  userId: string;
  geoId: string;
  group: ItemGroup | null;
  onSaved: (cart: CartResponse) => void;
}

export interface MissingUserIdStateProps {
  onHomeClick: () => void;
  onLeadsClick: () => void;
}

export interface LeadAlreadyConvertedStateProps {
  cartId?: string;
  userId: string;
  onHomeClick: () => void;
  onLeadsClick: () => void;
}

export interface PlaceOrderActionsProps {
  saving: boolean;
  submittingPaymentMethod: PlaceOrderPaymentMethod | null;
  onSave: () => void;
  onShowPlaceOrderConfirm: (paymentMethodType: PlaceOrderPaymentMethod) => void;
}

export interface PlaceOrderConfirmModalProps {
  paymentMethodType: PlaceOrderPaymentMethod;
  submittingPaymentMethod: PlaceOrderPaymentMethod | null;
  onClose: () => void;
  onConfirm: () => void;
}

export interface PlaceOrderResult {
  orderHash?: string;
  paymentMethodType?: string;
  paymentLinkUrl?: string | null;
  paymentLinkId?: string | null;
  message?: string;
}
