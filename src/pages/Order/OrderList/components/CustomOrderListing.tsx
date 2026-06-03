import { useEffect, useRef, type ReactNode } from "react";
import { ResponsiveList } from "../../../../components/ResponsiveList";
import { ListSkeleton } from "../../../../components/Skeleton/List";
import type {
  CustomOrderListingProps,
  OrderLineAddon,
  OrderSourceTag,
} from "../type";
import { ItemCountLineItemsPopover } from "./ItemCountLineItemsPopover";
import { MobileOrderCard } from "./MobileOrderCard";

const countOrderLineItems = (
  lines: Array<{ addOns?: OrderLineAddon[] | null }>,
): number => {
  return lines.reduce((n, line) => n + 1 + (line.addOns?.length ?? 0), 0);
};

const formatGrandTotal = (currencyCode: string, grandTotal?: number) => {
  const n =
    grandTotal === undefined || grandTotal === null ? NaN : Number(grandTotal);
  const amount = Number.isFinite(n) ? n.toFixed(2) : "—";
  return `${currencyCode} ${amount}`;
};

const SOURCE_TAG_SEP = "\u00b7";

function formatTagsCell(sourceTag?: OrderSourceTag | null): string | null {
  if (!sourceTag) return null;
  const name = sourceTag.name?.trim() ?? "";
  const reason = sourceTag.reason?.trim() ?? "";
  if (name === "") return null;
  if (reason === "") return name;
  return `${name} ${SOURCE_TAG_SEP} ${reason}`;
}

const th =
  "px-1.5 py-1.5 text-left text-[10px] font-bold text-gray-600 uppercase tracking-tight border-r border-gray-200 align-middle";
const thLast = `${th} border-r-0`;

/** Fixed column share (table-layout: fixed); sums to 100%. */
const col = {
  check: "w-[3%]",
  orderId: "w-[9%]",
  date: "w-[7%]",
  slot: "w-[7%]",
  payment: "w-[8%]",
  name: "w-[8%]",
  phone: "w-[7%]",
  city: "w-[5%]",
  vendor: "w-[5%]",
  driverName: "w-[6%]",
  driverPhone: "w-[6%]",
  items: "w-[5%]",
  amount: "w-[7%]",
  orderStatus: "w-[7%]",
  tags: "w-[10%]",
} as const;

const tdCore =
  "px-1.5 py-1.5 border-r border-gray-200 align-middle border-b text-[11px] leading-snug text-gray-900 max-w-0";
const td = `${tdCore} overflow-hidden`;
/** Order ID + old Shopify number: full text, wraps instead of ellipsis (table-fixed column). */
const tdOrderIds =
  "px-1.5 py-1.5 border-r border-gray-200 align-middle border-b text-[11px] leading-snug text-gray-900 whitespace-normal break-all";
/** Source tags: wrap full text (no ellipsis); last column — no right border. */
const tdTags =
  "px-1.5 py-1.5 border-r-0 border-gray-200 align-middle border-b text-[11px] leading-snug text-gray-900 whitespace-normal break-words";
const tdBadge = `${tdCore} overflow-visible`;

/** Checkbox column: same horizontal padding + flex center in header and body. */
const thCheckbox = `${col.check} border-r border-gray-200 align-middle px-1 py-1.5`;
const tdCheckbox = `${col.check} border-r border-gray-200 align-middle px-1 py-1.5`;

function Trunc({
  children,
  title,
  className = "",
}: {
  children: ReactNode;
  title?: string;
  className?: string;
}) {
  return (
    <span title={title} className={`block truncate ${className}`}>
      {children}
    </span>
  );
}

export const CustomOrderListing = ({
  data,
  loading = false,
  onRowClick,
  formatDeliveryDate,
  getPaymentStatusBadge,
  getOrderStatusBadge,
  selectedOrderIds,
  onToggleSelectAll,
  onToggleRow,
}: CustomOrderListingProps) => {
  const headerCheckboxDesktopRef = useRef<HTMLInputElement>(null);
  const headerCheckboxMobileRef = useRef<HTMLInputElement>(null);

  const allSelected =
    data.length > 0 && data.every((o) => selectedOrderIds.has(o.orderId));
  const someSelected = data.some((o) => selectedOrderIds.has(o.orderId));

  useEffect(() => {
    for (const ref of [
      headerCheckboxDesktopRef,
      headerCheckboxMobileRef,
    ] as const) {
      const el = ref.current;
      if (el) el.indeterminate = someSelected && !allSelected;
    }
  }, [someSelected, allSelected]);

  if (loading) {
    return <ListSkeleton />;
  }

  if (data.length === 0) {
    return (
      <div className="bg-white border border-gray-200 overflow-hidden rounded-xl shadow-sm">
        <div className="p-16 text-center">
          <p className="text-gray-500 font-medium text-base">
            No data available
          </p>
          <p className="text-gray-400 text-sm mt-1">
            Try adjusting your filters or search criteria
          </p>
        </div>
      </div>
    );
  }

  const badgeOpts = { compact: true } as const;

  const desktopTable = (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm min-w-0">
      <div className="overflow-x-auto min-w-0">
        <table className="w-full min-w-[1380px] border-collapse table-fixed text-left">
          <thead>
            <tr className="bg-gradient-to-b from-gray-50 to-gray-100/50 border-b border-gray-200">
              <th className={thCheckbox} onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-center">
                  <input
                    ref={headerCheckboxDesktopRef}
                    type="checkbox"
                    className="size-4 cursor-pointer accent-blue-600"
                    checked={allSelected}
                    onChange={(e) => onToggleSelectAll(e.target.checked)}
                    aria-label="Select all orders on this page"
                  />
                </div>
              </th>
              <th className={`${th} ${col.orderId}`}>Order ID</th>
              <th className={`${th} ${col.date}`}>Date</th>
              <th className={`${th} ${col.slot}`}>Slot</th>
              <th className={`${th} ${col.payment}`}>Payment</th>
              <th className={`${th} ${col.name}`}>Name</th>
              <th className={`${th} ${col.phone}`}>Phone</th>
              <th className={`${th} ${col.city}`}>City</th>
              <th className={`${th} ${col.vendor}`}>Vendor</th>
              <th className={`${th} ${col.driverName}`}>Driver name</th>
              <th className={`${th} ${col.driverPhone}`}>Driver phone</th>
              <th
                className={`${th} ${col.items} text-center`}
                title="Number of line items — hover the count to see images, names, prices, and quantities"
              >
                Item Count
              </th>
              <th className={`${th} ${col.amount}`}>Amount</th>
              <th className={`${th} ${col.orderStatus}`}>Delivery status</th>
              <th className={`${thLast} ${col.tags}`}>Tags</th>
            </tr>
          </thead>

          <tbody>
            {data.map((order, orderIndex) => {
              const lineItems = order.items ?? [];
              const lineItemCount = countOrderLineItems(lineItems);
              const rowBgClass =
                orderIndex % 2 === 0 ? "bg-white" : "bg-gray-50/50";
              const hoverClass = onRowClick
                ? "cursor-pointer"
                : "hover:bg-gray-100/50";
              const cellBorder = "border-b border-gray-200";
              const dateText = formatDeliveryDate(order.deliveryDate);
              const vendorName = order.vendorName?.trim() ?? "";
              const driverName = order.driverDetails?.name?.trim() ?? "";
              const driverPhone = order.driverDetails?.phone?.trim() ?? "";
              const tagsLine = formatTagsCell(order.sourceTag);
              const checked = selectedOrderIds.has(order.orderId);

              return (
                <tr
                  key={order.orderId}
                  className={`${rowBgClass} ${hoverClass} transition-colors duration-150`}
                  onClick={() => onRowClick?.(order)}
                >
                  <td
                    className={`${tdCheckbox} ${cellBorder}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        className="size-4 cursor-pointer accent-blue-600"
                        checked={checked}
                        onChange={(e) =>
                          onToggleRow(order.orderId, e.target.checked)
                        }
                        aria-label={`Select order ${order.orderId}`}
                      />
                    </div>
                  </td>
                  <td
                    className={`${tdOrderIds} ${cellBorder}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex flex-col gap-0.5">
                      {order.oldShopifyNo?.trim() ? (
                        <>
                          <span className="break-all font-mono text-sm font-semibold tabular-nums text-gray-900">
                            {order.oldShopifyNo.trim()}
                          </span>
                          <span className="font-mono text-[10px] font-normal tabular-nums leading-snug text-gray-500">
                            #{order.orderId}
                          </span>
                        </>
                      ) : (
                        <span className="font-semibold font-mono tabular-nums text-gray-900">
                          {order.orderId}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className={`${td} ${cellBorder}`}>
                    <Trunc title={dateText} className="font-medium">
                      {dateText}
                    </Trunc>
                  </td>
                  <td className={`${td} ${cellBorder}`}>
                    {order.timeSlotDisplay?.trim() ? (
                      <Trunc title={order.timeSlotDisplay}>
                        {order.timeSlotDisplay}
                      </Trunc>
                    ) : (
                      <span className="text-gray-400 italic">N/A</span>
                    )}
                  </td>
                  <td className={`${tdBadge} ${cellBorder}`}>
                    <div className="min-w-0 flex">
                      {getPaymentStatusBadge(order.paymentStatus, badgeOpts)}
                    </div>
                  </td>
                  <td className={`${td} ${cellBorder}`}>
                    {order.recipientName?.trim() ? (
                      <Trunc
                        title={order.recipientName}
                        className="font-medium"
                      >
                        {order.recipientName}
                      </Trunc>
                    ) : (
                      <span className="text-gray-400 italic">N/A</span>
                    )}
                  </td>
                  <td className={`${td} ${cellBorder}`}>
                    {order.recipientPhone?.trim() ? (
                      <Trunc
                        title={order.recipientPhone}
                        className="font-mono tabular-nums text-[11px]"
                      >
                        {order.recipientPhone}
                      </Trunc>
                    ) : (
                      <span className="text-gray-400 italic">N/A</span>
                    )}
                  </td>
                  <td className={`${td} ${cellBorder}`}>
                    {order.city?.trim() ? (
                      <Trunc title={order.city} className="capitalize">
                        {order.city}
                      </Trunc>
                    ) : (
                      <span className="text-gray-400 italic">N/A</span>
                    )}
                  </td>
                  <td className={`${td} ${cellBorder}`}>
                    {vendorName ? (
                      <Trunc title={vendorName} className="font-medium">
                        {vendorName}
                      </Trunc>
                    ) : (
                      <span className="text-gray-400 italic">N/A</span>
                    )}
                  </td>
                  <td className={`${td} ${cellBorder}`}>
                    {driverName ? (
                      <Trunc title={driverName} className="font-medium">
                        {driverName}
                      </Trunc>
                    ) : (
                      <span className="text-gray-500">-</span>
                    )}
                  </td>
                  <td className={`${td} ${cellBorder}`}>
                    {driverPhone ? (
                      <Trunc
                        title={driverPhone}
                        className="font-mono tabular-nums text-[11px]"
                      >
                        {driverPhone}
                      </Trunc>
                    ) : (
                      <span className="text-gray-500">-</span>
                    )}
                  </td>
                  <td
                    className={`${td} text-center align-middle overflow-visible ${cellBorder}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ItemCountLineItemsPopover
                      count={lineItemCount}
                      currencyCode={order.currencyCode}
                      lineItems={lineItems}
                    />
                  </td>
                  <td className={`${td} ${cellBorder}`}>
                    <Trunc
                      title={formatGrandTotal(
                        order.currencyCode,
                        order.priceBreakup?.grandTotal,
                      )}
                      className="font-semibold tabular-nums"
                    >
                      {formatGrandTotal(
                        order.currencyCode,
                        order.priceBreakup?.grandTotal,
                      )}
                    </Trunc>
                  </td>
                  <td className={`${tdBadge} ${cellBorder}`}>
                    <div className="min-w-0 flex">
                      {getOrderStatusBadge(order.deliveryStatus, badgeOpts)}
                    </div>
                  </td>
                  <td className={`${tdTags} ${cellBorder}`}>
                    {tagsLine ? (
                      <span title={tagsLine}>{tagsLine}</span>
                    ) : (
                      <span className="text-gray-400 italic">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  const mobileCards = (
    <div className="space-y-3">
      <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-2.5 shadow-sm ring-1 ring-gray-950/5">
        <input
          ref={headerCheckboxMobileRef}
          type="checkbox"
          className="size-4 cursor-pointer accent-blue-600"
          checked={allSelected}
          onChange={(e) => onToggleSelectAll(e.target.checked)}
          aria-label="Select all orders on this page"
        />
        <span className="text-sm font-medium text-gray-700" aria-live="polite">
          Select all on this page
          <span className="font-normal text-gray-500">{` (${data.length})`}</span>
        </span>
      </div>
      {data.map((order) => (
        <MobileOrderCard
          key={order.orderId}
          order={order}
          checked={selectedOrderIds.has(order.orderId)}
          onToggleCheck={(c) => onToggleRow(order.orderId, c)}
          onOpen={onRowClick ? () => onRowClick(order) : undefined}
          formatDeliveryDate={formatDeliveryDate}
          getPaymentStatusBadge={getPaymentStatusBadge}
          getOrderStatusBadge={getOrderStatusBadge}
        />
      ))}
    </div>
  );

  return <ResponsiveList mobile={mobileCards} desktop={desktopTable} />;
};
