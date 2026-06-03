import type { KeyboardEvent } from "react";
import { ListCard } from "../../../../components/ListCard";
import type {
  MobileOrderCardProps,
  OrderGroupResponse,
  OrderLineAddon,
} from "../type";
import { ItemCountLineItemsPopover } from "./ItemCountLineItemsPopover";
import { MobileField } from "./MobileField";

const countOrderLineItems = (
  lines: Array<{ addOns?: OrderLineAddon[] | null }>,
): number => {
  return lines.reduce((n, line) => n + 1 + (line.addOns?.length ?? 0), 0);
};

const formatTagsCell = (order: OrderGroupResponse): string | null => {
  const sourceTag = order.sourceTag;
  if (!sourceTag) return null;
  const name = sourceTag.name?.trim() ?? "";
  const reason = sourceTag.reason?.trim() ?? "";
  if (name === "") return null;
  if (reason === "") return name;
  return `${name} \u00b7 ${reason}`;
};

const stopPropagation = <E extends { stopPropagation(): void }>(e: E) => {
  e.stopPropagation();
};

export const MobileOrderCard = ({
  order,
  checked,
  onToggleCheck,
  onOpen,
  formatDeliveryDate,
  getPaymentStatusBadge,
  getOrderStatusBadge,
}: MobileOrderCardProps) => {
  const interactive = Boolean(onOpen);

  const tagsLine = formatTagsCell(order);

  const handleKeyActivate = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!interactive || !onOpen) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen();
    }
  };

  const primaryTitle = order.oldShopifyNo?.trim()
    ? order.oldShopifyNo.trim()
    : `#${order.orderId}`;

  return (
    <ListCard padded={false}>
      <div
        role={interactive ? "button" : undefined}
        tabIndex={interactive ? 0 : undefined}
        aria-label={
          interactive
            ? `Order ${primaryTitle}${order.oldShopifyNo?.trim() ? `, reference #${order.orderId}` : ""}. Open details.`
            : undefined
        }
        className={`p-4 transition-colors sm:p-5 ${interactive ? "cursor-pointer hover:bg-gray-50/90 active:bg-gray-50" : ""}`}
        onClick={interactive ? () => onOpen?.() : undefined}
        onKeyDown={interactive ? handleKeyActivate : undefined}
      >
        <div className="flex gap-4">
          <div
            className="flex shrink-0 flex-col pt-1"
            onClick={stopPropagation}
            onPointerDown={stopPropagation}
          >
            <input
              type="checkbox"
              className="size-[1.125rem] cursor-pointer rounded border-gray-300 accent-blue-600"
              checked={checked}
              onChange={(e) => onToggleCheck(e.target.checked)}
              aria-label={`Select order ${order.orderId}`}
            />
          </div>

          <div className="min-w-0 flex-1 space-y-5">
            {/* Order IDs — aligns with desktop “Order ID” column */}
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <div
                className="min-w-0"
                onClick={stopPropagation}
                onPointerDown={stopPropagation}
                role="presentation"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
                  Order ID
                </p>
                <div className="mt-1.5 space-y-0.5 font-mono">
                  {order.oldShopifyNo?.trim() ? (
                    <>
                      <p className="break-all text-base font-semibold tabular-nums text-gray-900">
                        {order.oldShopifyNo.trim()}
                      </p>
                      <p className="text-[11px] font-normal tabular-nums leading-snug text-gray-500">
                        #{order.orderId}
                      </p>
                    </>
                  ) : (
                    <p className="text-base font-semibold tabular-nums text-gray-900">
                      #{order.orderId}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="h-px bg-gradient-to-r from-gray-200 via-gray-100 to-transparent" />

            <div className="grid grid-cols-2 gap-x-4 gap-y-5 text-sm leading-snug">
              <MobileField label="Date">
                <span className="font-semibold text-gray-900">
                  {formatDeliveryDate(order.deliveryDate)}
                </span>
              </MobileField>

              <MobileField label="Slot">
                {order.timeSlotDisplay ? (
                  <span className="font-medium text-gray-900">
                    {order.timeSlotDisplay}
                  </span>
                ) : (
                  <span className="text-sm italic tracking-normal text-gray-400 normal-case">
                    N/A
                  </span>
                )}
              </MobileField>

              <MobileField label="Payment" spanFull interactive>
                <div className="flex flex-wrap gap-2">
                  {getPaymentStatusBadge(order.paymentStatus, {
                    compact: true,
                  })}
                </div>
              </MobileField>

              <MobileField label="Name">
                {order.recipientName ? (
                  <span className="font-semibold text-gray-900">
                    {order.recipientName}
                  </span>
                ) : (
                  <span className="text-sm italic tracking-normal text-gray-400 normal-case">
                    N/A
                  </span>
                )}
              </MobileField>

              <MobileField label="Phone">
                {order.recipientPhone ? (
                  <span className="break-all font-mono text-[13px] tabular-nums text-gray-800">
                    {order.recipientPhone}
                  </span>
                ) : (
                  <span className="text-sm italic tracking-normal text-gray-400 normal-case">
                    N/A
                  </span>
                )}
              </MobileField>

              <MobileField label="City">
                {order.city ? (
                  <span className="capitalize font-medium text-gray-900">
                    {order.city}
                  </span>
                ) : (
                  <span className="text-sm italic tracking-normal text-gray-400 normal-case">
                    N/A
                  </span>
                )}
              </MobileField>

              <MobileField label="Vendor">
                {order.vendorName ? (
                  <span className="font-medium text-gray-900">
                    {order.vendorName}
                  </span>
                ) : (
                  <span className="text-sm italic tracking-normal text-gray-400 normal-case">
                    N/A
                  </span>
                )}
              </MobileField>

              <MobileField label="Driver name">
                {order.driverDetails?.name ? (
                  <span className="font-medium text-gray-900">
                    {order.driverDetails.name}
                  </span>
                ) : (
                  <span className="text-sm font-normal text-gray-500 normal-case">
                    -
                  </span>
                )}
              </MobileField>

              <MobileField label="Driver phone">
                {order.driverDetails?.phone ? (
                  <span className="break-all font-mono text-[13px] tabular-nums text-gray-800">
                    {order.driverDetails.phone}
                  </span>
                ) : (
                  <span className="text-sm font-normal text-gray-500 normal-case">
                    -
                  </span>
                )}
              </MobileField>

              <MobileField label="Item count" interactive>
                <ItemCountLineItemsPopover
                  count={countOrderLineItems(order.items ?? [])}
                  currencyCode={order.currencyCode}
                  lineItems={order.items ?? []}
                />
              </MobileField>

              <MobileField label="Amount">
                <span className="font-mono text-base font-bold tabular-nums text-gray-900">
                  {order.currencyCode && order.priceBreakup?.grandTotal != null
                    ? `${order.currencyCode} ${order.priceBreakup.grandTotal}`
                    : "-"}
                </span>
              </MobileField>

              <MobileField label="Delivery status" spanFull interactive>
                <div className="flex flex-wrap gap-2">
                  {getOrderStatusBadge(order.deliveryStatus, { compact: true })}
                </div>
              </MobileField>

              <MobileField label="Tags" spanFull>
                {tagsLine ? (
                  <p className="whitespace-pre-wrap break-words text-[13px] font-medium text-gray-800">
                    {tagsLine}
                  </p>
                ) : (
                  <span className="text-[13px] text-gray-400">—</span>
                )}
              </MobileField>
            </div>
          </div>
        </div>
      </div>
    </ListCard>
  );
};
