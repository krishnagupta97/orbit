import {
  useState,
  useEffect,
  useCallback,
  useMemo,
  lazy,
  Suspense,
} from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CreditCard, FileText, Link2, Undo2 } from "lucide-react";
import { toast } from "react-toastify";
import { get, put } from "../../../service/networkHandler";
import { ORDER_BASE_URL } from "../../../service/endpoints";
import { Breadcrumbs } from "../../../components/Breadcrumbs";
import { Button } from "../../../components/Button";
import { OrderDetailsSkeleton } from "../../../components/Skeleton/OrderDetails";
import {
  getPaymentStatusBadge,
  getOrderStatusBadge,
  formatCurrencyAmount,
  isPaymentStatusPending,
} from "../../../utils/shared";
import type { DeliveryAddress, OrderGroupResponse } from "../OrderList/type";
import type {
  EditSection,
  OrderDetailsApiResponse,
  OrderEditApiResponse,
  OrderEditRequest,
  PriceSummaryCardProps,
  OrderTimelineApiResponse,
  OrderTimelineEntry,
} from "./type";
import { BatchStatusMenu } from "../OrderList/components/BatchStatusMenu";
import { OrderSummaryCard } from "./components/OrderSummaryCard";
import { RefundOrderModal } from "./components/RefundOrderModal";
import { ChangePaymentStatusModal } from "./components/ChangePaymentStatusModal";
import { PaymentLinkModal } from "./components/PaymentLinkModal";
import { DeliveryShippingCard } from "./components/DeliveryShippingCard";
import { RecipientAddressCard } from "./components/RecipientAddressCard";
import { CustomerSenderCard } from "./components/CustomerSenderCard";
import { GiftCard } from "./components/GiftCard";
import { SpecialInstructionsCard } from "./components/SpecialInstructionsCard";
import { LineItemsCard } from "./components/LineItemsCard";
import { EditPersonalizationModal } from "./components/EditPersonalizationModal";
import { DriverDetailsCard } from "./components/DriverDetailsCard";
import { DeliveryCaptureImagesCard } from "./components/DeliveryCaptureImagesCard";
import { MetadataCard } from "./components/MetadataCard";
import { VendorCard } from "./components/VendorCard";
import { PriceSummaryCard } from "./components/PriceSummaryCard";
import { OrderCouponCard } from "./components/OrderCouponCard";
import { InternalNoteCard } from "./components/InternalNoteCard";
import { OrderTimelineCard } from "./components/OrderTimelineCard";
import { EditAddressModal } from "./components/EditAddressModal";
import { EditDeliveryModal } from "./components/EditDeliveryModal";
import { EditGiftModal } from "./components/EditGiftModal";
import { EditSenderModal } from "./components/EditSenderModal";
import { EditSpecialInstructionsModal } from "./components/EditSpecialInstructionsModal";
import { EditLineItemsModal } from "./components/EditLineItemsModal";
import { EditSourceTagModal } from "./components/EditSourceTagModal";
import { OrderDetailsErrorState } from "./components/OrderDetailsErrorState";
import { SectionEditTrigger } from "./components/SectionEditTrigger";

const OrderInvoiceBundle = lazy(
  () => import("./components/OrderInvoiceBundle"),
);

const formatAddressLines = (addr?: DeliveryAddress): string[] => {
  if (!addr) return [];
  if (addr.formattedArea?.trim()) {
    const lines = [addr.formattedArea.trim()];
    if (addr.label?.trim()) {
      lines.push(`Saved as: ${addr.label.trim()}`);
    }
    return lines;
  }
  const lines: string[] = [];
  const nameFromParts = [addr.first_name, addr.last_name]
    .filter(Boolean)
    .join(" ")
    .trim();
  if (nameFromParts) lines.push(nameFromParts);
  if (addr.name?.trim() && addr.name.trim() !== nameFromParts) {
    lines.push(addr.name.trim());
  }
  if (addr.company?.trim()) lines.push(addr.company.trim());
  if (addr.address1?.trim()) lines.push(addr.address1.trim());
  if (addr.address2?.trim()) lines.push(addr.address2.trim());
  const cityLine = [addr.city, addr.country].filter(Boolean).join(", ");
  if (cityLine) lines.push(cityLine);
  if (addr.phone?.trim()) lines.push(addr.phone.trim());
  return lines;
};

const buildDifferenceLine = ({
  currencyCode,
  differenceAmount,
}: {
  currencyCode: string;
  differenceAmount?: number | null;
}): PriceSummaryCardProps["differenceLine"] => {
  const hasDifference =
    differenceAmount != null &&
    typeof differenceAmount === "number" &&
    Number.isFinite(differenceAmount);

  if (!hasDifference) return null;

  if (differenceAmount > 0) {
    return {
      formatted: formatCurrencyAmount(currencyCode, differenceAmount),
      caption:
        "Positive balance means the order total is higher than what the customer has paid (after refunds). Collect this amount or send a payment link.",
      variant: "due",
    };
  }

  if (differenceAmount < 0) {
    return {
      formatted: formatCurrencyAmount(currencyCode, differenceAmount),
      caption:
        "Negative balance means payments exceed the current order total. The customer is owed this amount back (refund or adjustment).",
      variant: "credit",
    };
  }

  return {
    formatted: formatCurrencyAmount(currencyCode, 0),
    caption:
      "Paid balance matches the order total for this view — nothing extra to collect and no refund difference from this field.",
    variant: "settled",
  };
};

export const OrderDetails = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<OrderGroupResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editSection, setEditSection] = useState<EditSection>(null);
  const [saving, setSaving] = useState(false);
  const [editPersonalizationLine, setEditPersonalizationLine] = useState<
    number | null
  >(null);
  const [refundModalOpen, setRefundModalOpen] = useState(false);
  const [paymentLinkModalOpen, setPaymentLinkModalOpen] = useState(false);
  const [paymentStatusModalOpen, setPaymentStatusModalOpen] = useState(false);
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);
  const [invoiceDownloading, setInvoiceDownloading] = useState(false);
  const [timelineEntries, setTimelineEntries] = useState<OrderTimelineEntry[]>(
    [],
  );
  const [timelineLoading, setTimelineLoading] = useState(false);
  const [timelineError, setTimelineError] = useState<string | null>(null);

  const fetchTimeline = useCallback(async () => {
    if (!orderId) return;
    try {
      setTimelineLoading(true);
      setTimelineError(null);
      const res = await get<OrderTimelineApiResponse>(
        `${ORDER_BASE_URL}/${orderId}/timeline`,
      );
      if (res.success === false) {
        setTimelineEntries([]);
        setTimelineError(
          res.message?.trim() ||
            res.errorCode?.trim() ||
            "Could not load order timeline",
        );
        return;
      }
      setTimelineEntries(Array.isArray(res.data) ? res.data : []);
    } catch {
      setTimelineEntries([]);
      setTimelineError("Could not load order timeline");
    } finally {
      setTimelineLoading(false);
    }
  }, [orderId]);

  const fetchOrderDetails = useCallback(async () => {
    if (!orderId) {
      setError("Order ID is required");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await get<OrderDetailsApiResponse>(
        `${ORDER_BASE_URL}/${orderId}`,
      );
      if (response.success === false || response.data == null) {
        setError("Failed to load order details");
        setOrder(null);
        return;
      }
      setOrder(response.data);
      void fetchTimeline();
    } catch (err: unknown) {
      console.error("Failed to fetch order details:", err);
      setError("Failed to load order details");
    } finally {
      setLoading(false);
    }
  }, [orderId, fetchTimeline]);

  const refetchOrderDetails = useCallback(async (): Promise<boolean> => {
    if (!orderId) return false;
    try {
      const response = await get<OrderDetailsApiResponse>(
        `${ORDER_BASE_URL}/${orderId}`,
      );
      if (response.success === false || response.data == null) {
        return false;
      }
      setOrder(response.data);
      void fetchTimeline();
      return true;
    } catch {
      return false;
    }
  }, [orderId, fetchTimeline]);

  const handleSaveEdit = useCallback(
    async (body: OrderEditRequest): Promise<boolean> => {
      if (!orderId) return false;
      setSaving(true);
      try {
        const res = await put<OrderEditApiResponse>(
          `${ORDER_BASE_URL}/${orderId}`,
          body,
        );
        if (res.success === false) {
          toast.error(res.errorCode || res.message || "Update failed");
          return false;
        }
        toast.success("Order updated");
        setEditSection(null);
        const ok = await refetchOrderDetails();
        if (!ok) {
          toast.error("Order saved but failed to refresh details");
        }
        return true;
      } catch (e: unknown) {
        toast.error(e instanceof Error ? e.message : "Update failed");
        return false;
      } finally {
        setSaving(false);
      }
    },
    [orderId, refetchOrderDetails],
  );

  const addressLines = order ? formatAddressLines(order.deliveryAddress) : [];

  const singleOrderBatchSelection = useMemo(
    () => new Set(order != null ? [order.orderId] : []),
    [order?.orderId],
  );

  useEffect(() => {
    fetchOrderDetails();
  }, [fetchOrderDetails]);

  useEffect(() => {
    setInvoiceModalOpen(false);
  }, [orderId]);

  if (loading) {
    return <OrderDetailsSkeleton />;
  }

  if (error || !order) {
    return (
      <OrderDetailsErrorState
        error={error}
        onHomeClick={() => navigate("/")}
        onOrdersClick={() => navigate("/order")}
      />
    );
  }

  const { priceBreakup, currencyCode, items } = order;
  const lineItems = items ?? [];

  const shippingCostFormatted = formatCurrencyAmount(
    currencyCode,
    order.shippingCost ?? priceBreakup.shippingTotal,
  );

  const diffRaw = order.differenceAmount;
  const hasDiff =
    diffRaw != null && typeof diffRaw === "number" && Number.isFinite(diffRaw);
  const diffNum = hasDiff ? diffRaw : null;

  const canMarkPaymentCaptured = isPaymentStatusPending(order.paymentStatus);
  const refundAllowed = hasDiff && diffNum !== null && diffNum < 0;
  const paymentLinkAllowed = hasDiff && diffNum !== null && diffNum > 0;
  const zeroDiff = hasDiff && diffNum === 0;

  const refundCap =
    hasDiff && diffNum != null && diffNum < 0 ? Math.abs(diffNum) : undefined;

  const differenceLine = buildDifferenceLine({
    currencyCode,
    differenceAmount: order.differenceAmount,
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50/80 to-slate-100/40 pb-12">
      <div className="mx-auto px-3 py-4 sm:px-6 sm:py-6">
        <div className="mb-5 hidden md:mb-6 md:block">
          <Breadcrumbs
            items={[
              { label: "Home", onClick: () => navigate("/") },
              { label: "Orders", onClick: () => navigate("/order") },
              { label: `Order #${order.orderId}` },
            ]}
          />
        </div>

        <div className="mb-6 sm:mb-8">
          <OrderSummaryCard
            orderId={order.orderId}
            oldShopifyNo={order.oldShopifyNo}
            countryCode={order.countryCode}
            createdAt={order.createdAt}
            updatedAt={order.updatedAt}
            paymentStatusBadge={getPaymentStatusBadge(order.paymentStatus)}
            orderStatusBadge={
              (order.deliveryStatus ?? order.orderStatus)?.trim()
                ? getOrderStatusBadge(
                    (order.deliveryStatus ?? order.orderStatus) as string,
                  )
                : null
            }
            actions={
              <>
                <BatchStatusMenu
                  selectedOrderIds={singleOrderBatchSelection}
                  onCompleted={() => {
                    void refetchOrderDetails();
                  }}
                  triggerLabel="Change Status"
                  triggerVariant="softPrimary"
                  triggerClassName="w-full justify-center gap-2 py-2.5 font-bold shadow-sm sm:w-auto sm:min-w-[10.5rem] sm:px-6"
                />
                <Button
                  type="button"
                  variant="softPrimary"
                  size="sm"
                  className="w-full justify-center gap-2 py-2.5 font-bold shadow-sm sm:w-auto sm:min-w-[10.5rem] sm:px-6"
                  disabled={!canMarkPaymentCaptured}
                  title={
                    canMarkPaymentCaptured
                      ? undefined
                      : "Marking payment as captured is only available when payment status is pending"
                  }
                  onClick={() => setPaymentStatusModalOpen(true)}
                >
                  <CreditCard className="size-3.5 shrink-0" aria-hidden />
                  Payment status
                </Button>
                <Button
                  type="button"
                  variant="softPrimary"
                  size="sm"
                  className="w-full justify-center gap-2 py-2.5 font-bold shadow-sm sm:w-auto sm:min-w-[10.5rem] sm:px-6"
                  disabled={!paymentLinkAllowed}
                  title={
                    paymentLinkAllowed
                      ? undefined
                      : zeroDiff
                        ? "No additional payment due for the current balance"
                        : hasDiff && diffNum !== null && diffNum < 0
                          ? "Customer is owed money — use refund instead of a payment link"
                          : !hasDiff
                            ? "Payment link is available when the order reports a positive balance due"
                            : "No payment link when there is nothing to collect"
                  }
                  onClick={() => setPaymentLinkModalOpen(true)}
                >
                  <Link2 className="size-3.5 shrink-0" aria-hidden />
                  Payment link
                </Button>
                <Button
                  type="button"
                  variant="softPrimary"
                  size="sm"
                  className="w-full justify-center gap-2 py-2.5 font-bold shadow-sm sm:w-auto sm:min-w-[10.5rem] sm:px-6"
                  disabled={!refundAllowed}
                  title={
                    refundAllowed
                      ? undefined
                      : zeroDiff
                        ? "Balance is settled — refund is not applicable for this difference"
                        : hasDiff && diffNum !== null && diffNum > 0
                          ? "Collect the outstanding balance with a payment link first"
                          : "Refund is only available when the difference amount is less than zero"
                  }
                  onClick={() => setRefundModalOpen(true)}
                >
                  <Undo2 className="size-3.5 shrink-0" aria-hidden />
                  Refund
                </Button>
                <Button
                  type="button"
                  variant="softPrimary"
                  size="sm"
                  className="w-full justify-center gap-2 py-2.5 font-bold shadow-sm sm:w-auto sm:min-w-[10.5rem] sm:px-6"
                  disabled={invoiceDownloading}
                  onClick={() => setInvoiceModalOpen(true)}
                >
                  <FileText className="size-3.5 shrink-0" aria-hidden />
                  Invoice
                </Button>
              </>
            }
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
          <div className="xl:col-span-2 space-y-6">
            <DeliveryShippingCard
              deliveryDate={order.deliveryDate}
              timeSlotDisplay={order.timeSlotDisplay}
              shippingMethod={order.shippingMethod}
              shippingCostFormatted={shippingCostFormatted}
              headerAction={
                <SectionEditTrigger
                  label="Edit delivery"
                  onClick={() => setEditSection("delivery")}
                />
              }
            />

            <RecipientAddressCard
              recipientName={order.recipientName}
              recipientPhone={order.recipientPhone}
              city={order.city}
              addressLines={addressLines}
              headerAction={
                <SectionEditTrigger
                  label="Edit address"
                  onClick={() => setEditSection("address")}
                />
              }
            />

            <CustomerSenderCard
              senderName={order.senderInfo?.name}
              senderDialCode={order.senderInfo?.dialCode}
              senderPhone={order.senderInfo?.phone}
              senderEmail={order.senderInfo?.email}
              senderIsHidden={order.senderInfo?.isHidden}
              headerAction={
                <SectionEditTrigger
                  label="Edit sender"
                  onClick={() => setEditSection("sender")}
                />
              }
            />

            <GiftCard
              messageCardInfo={order.messageCardInfo}
              headerAction={
                <SectionEditTrigger
                  label="Edit message card"
                  onClick={() => setEditSection("gift")}
                />
              }
            />

            <SpecialInstructionsCard
              text={order.specialInstructions ?? ""}
              headerAction={
                <SectionEditTrigger
                  label="Edit special instructions"
                  onClick={() => setEditSection("special")}
                />
              }
            />

            {order?.driverDetails ? (
              <DriverDetailsCard
                name={order.driverDetails.name}
                phone={order.driverDetails.phone}
              />
            ) : null}

            <MetadataCard
              source={order.source}
              customerType={order.customerType}
              sourceTagName={order.sourceTag?.name}
              sourceTagReason={order.sourceTag?.reason}
              headerAction={
                <SectionEditTrigger
                  label="Edit source tag"
                  onClick={() => setEditSection("sourceTag")}
                />
              }
            />

            <DeliveryCaptureImagesCard
              qualityCheckUrl={order.qualityCheck}
              deliveryProofUrl={order.deliveryProof}
            />

            <LineItemsCard
              itemCount={lineItems.length}
              lines={lineItems}
              formatMoney={(value) => formatCurrencyAmount(currencyCode, value)}
              onEditPersonalization={setEditPersonalizationLine}
              headerAction={
                <SectionEditTrigger
                  label="Edit line items"
                  onClick={() => setEditSection("lines")}
                />
              }
            />

            <OrderTimelineCard
              entries={timelineEntries}
              loading={timelineLoading}
              error={timelineError}
              onRetry={() => {
                void fetchTimeline();
              }}
            />
          </div>

          <div>
            <div className="xl:sticky xl:top-6 flex flex-col gap-6">
              <VendorCard
                vendorName={order.vendorName}
                vendorId={order.vendorId}
              />

              <PriceSummaryCard
                subtotalFormatted={formatCurrencyAmount(
                  currencyCode,
                  priceBreakup.subtotal,
                )}
                discountFormatted={formatCurrencyAmount(
                  currencyCode,
                  priceBreakup.discountTotal,
                )}
                taxFormatted={formatCurrencyAmount(
                  currencyCode,
                  priceBreakup.taxTotal,
                )}
                shippingFormatted={formatCurrencyAmount(
                  currencyCode,
                  priceBreakup.shippingTotal,
                )}
                grandTotalFormatted={formatCurrencyAmount(
                  currencyCode,
                  priceBreakup.grandTotal,
                )}
                differenceLine={differenceLine}
              />

              <OrderCouponCard
                orderId={order.orderId}
                promoCode={order.promoCode}
                onApplied={refetchOrderDetails}
              />

              <InternalNoteCard
                internalNote={order.internalNote}
                saving={saving}
                onSave={handleSaveEdit}
              />
            </div>
          </div>
        </div>
      </div>

      {order ? (
        <>
          <Suspense fallback={null}>
            <OrderInvoiceBundle
              order={order}
              invoiceModalOpen={invoiceModalOpen}
              onCloseModal={() => setInvoiceModalOpen(false)}
              onDownloadingChange={setInvoiceDownloading}
            />
          </Suspense>
          <EditDeliveryModal
            isOpen={editSection === "delivery"}
            onClose={() => setEditSection(null)}
            order={order}
            saving={saving}
            onSave={handleSaveEdit}
          />
          <EditAddressModal
            isOpen={editSection === "address"}
            onClose={() => setEditSection(null)}
            order={order}
            saving={saving}
            onSave={handleSaveEdit}
          />
          <EditSenderModal
            isOpen={editSection === "sender"}
            onClose={() => setEditSection(null)}
            order={order}
            saving={saving}
            onSave={handleSaveEdit}
          />
          <EditGiftModal
            isOpen={editSection === "gift"}
            onClose={() => setEditSection(null)}
            order={order}
            saving={saving}
            onSave={handleSaveEdit}
          />
          <EditSpecialInstructionsModal
            isOpen={editSection === "special"}
            onClose={() => setEditSection(null)}
            order={order}
            saving={saving}
            onSave={handleSaveEdit}
          />
          <EditLineItemsModal
            isOpen={editSection === "lines"}
            onClose={() => setEditSection(null)}
            lines={lineItems}
            currencyCode={order.currencyCode}
            saving={saving}
            onSave={handleSaveEdit}
            initialInternalNote={order.internalNote}
          />
          <EditSourceTagModal
            isOpen={editSection === "sourceTag"}
            onClose={() => setEditSection(null)}
            order={order}
            saving={saving}
            onSave={handleSaveEdit}
          />
          {editPersonalizationLine != null ? (
            <EditPersonalizationModal
              isOpen
              onClose={() => setEditPersonalizationLine(null)}
              allLines={lineItems}
              lineIndex={editPersonalizationLine}
              onSave={handleSaveEdit}
              saving={saving}
            />
          ) : null}
          <PaymentLinkModal
            isOpen={paymentLinkModalOpen}
            onClose={() => setPaymentLinkModalOpen(false)}
            orderId={order.orderId}
            currencyCode={order.currencyCode}
            amountDueFormatted={
              hasDiff && diffNum != null && diffNum > 0
                ? formatCurrencyAmount(currencyCode, diffNum)
                : `${currencyCode} 0.00`
            }
            countryCode={order.countryCode}
            onSuccess={refetchOrderDetails}
          />
          <RefundOrderModal
            isOpen={refundModalOpen}
            onClose={() => setRefundModalOpen(false)}
            orderId={order.orderId}
            grandTotal={order.priceBreakup.grandTotal ?? 0}
            refundCap={refundCap}
            currencyCode={order.currencyCode}
            countryCode={order.countryCode}
            onRefunded={refetchOrderDetails}
          />
          <ChangePaymentStatusModal
            isOpen={paymentStatusModalOpen}
            onClose={() => setPaymentStatusModalOpen(false)}
            currentPaymentStatus={order.paymentStatus}
            onSave={handleSaveEdit}
            saving={saving}
          />
        </>
      ) : null}
    </div>
  );
};
