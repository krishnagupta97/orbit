import { useState } from "react";
import { Clock, Pencil, Trash2 } from "lucide-react";
import { Selector } from "../../../../components/Selector";
import { formatCurrencyAmount, formatDate } from "../../../../utils/shared";
import { post } from "../../../../service/networkHandler";
import { ORDER_BASE_URL } from "../../../../service/endpoints";
import { RemoveLineItemConfirmDialog } from "./RemoveLineItemConfirmDialog";
import type {
  ApiResponse,
  CartLineItem,
  CartResponse,
  DeliveryDetailsCardProps,
  LineItemDeleteTarget,
} from "../type";

const getQuantityOptions = (quantity: number) =>
  Array.from({ length: Math.max(6, quantity) }, (_, index) => index + 1);

export const DeliveryDetailsCard = ({
  itemGroups,
  userId,
  geoId,
  currencyCode,
  onCartUpdated,
  onChangeDelivery,
}: DeliveryDetailsCardProps) => {
  const [updatingLineItemKey, setUpdatingLineItemKey] = useState<string | null>(
    null,
  );
  const [lineItemDeleteTarget, setLineItemDeleteTarget] =
    useState<LineItemDeleteTarget | null>(null);

  const shipmentGroups = itemGroups ?? [];

  const handleUpdateLineItemQuantity = async (
    item: CartLineItem,
    quantity: number,
  ) => {
    const lineItemKey = `${item.productId}-${item.sequenceNumber}`;
    setUpdatingLineItemKey(lineItemKey);
    try {
      const res = await post<ApiResponse<CartResponse>>(
        `${ORDER_BASE_URL}/abandoned-carts/line-items`,
        {
          userId,
          geoId,
          quantity,
          productId: item.productId,
          sequenceNumber: item.sequenceNumber,
          variantId: item.variantId ?? null,
          sku: item.sku ?? null,
          itemType: item.itemType ?? "MAIN",
          parentProductId: item.parentProductId ?? null,
          personalizedDetailMap:
            item.personalizedDetailMap ?? item.personalizedDetails,
          comments: item.comments,
          vendorId: item.vendorId,
          shipmentMethodId: item.shipmentMethodId,
          requestedDeliveryDate: item.requestedDeliveryDate,
          timeSlotId: item.timeSlotId,
          timeSlotDisplay: item.timeSlotDisplay,
        },
      );
      if (res.success === false || res.data == null) {
        throw new Error(res.message || "Line item update failed");
      }
      onCartUpdated(res.data);
    } finally {
      setUpdatingLineItemKey(null);
    }
  };

  const handleConfirmRemoveLineItem = () => {
    if (!lineItemDeleteTarget) return;
    const { item } = lineItemDeleteTarget;
    setLineItemDeleteTarget(null);
    void handleUpdateLineItemQuantity(item, 0);
  };

  return (
    <>
      <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-none ring-1 ring-slate-900/5">
        <div className="border-b border-slate-100 bg-white px-4 py-3">
          <h2 className="text-sm font-semibold text-slate-900">
            Delivery details
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Choose delivery schedule for each shipment group
          </p>
        </div>
        <div className="divide-y divide-slate-100">
          {shipmentGroups.length === 0 ? (
            <p className="px-4 py-3 text-sm text-slate-500">
              No items in this cart.
            </p>
          ) : (
            shipmentGroups.map((group, groupIndex) => {
              const shipmentGroupKey = group.groupKey ?? `group-${groupIndex}`;
              const lineItems = group.items ?? [];
              const isNotServiceable =
                group.isServiceable === false ||
                String(group.isServiceable) === "false";
              const shipmentMethodLabel =
                group.shipmentMethodName ?? "Standard delivery";
              const timeSlotLabel = group.timeSlotDisplay ?? "—";
              const deliveryDateLabel = group.estimatedDeliveryDate
                ? formatDate(group.estimatedDeliveryDate)
                : "";
              const deliveryChargeAmount =
                group.deliveryCharges ?? group.groupShipping ?? 0;
              const deliveryChargeText = formatCurrencyAmount(
                currencyCode,
                deliveryChargeAmount,
              );

              return (
                <div key={shipmentGroupKey} className="px-4 py-3">
                  {isNotServiceable ? (
                    <p className="mb-4 rounded-xl border border-red-100 bg-red-50 px-3 py-2 text-sm font-medium text-red-800">
                      {String(
                        group.notServiceableReason ??
                          group.notServiceableMessage ??
                          "This shipment is not serviceable for the selected area.",
                      )}
                    </p>
                  ) : null}

                  <div className="mb-5 flex flex-wrap items-start justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3">
                    <div className="flex min-w-0 flex-1 gap-3">
                      <Clock
                        className="mt-0.5 size-5 shrink-0 text-red-500"
                        aria-hidden
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900">
                          {shipmentMethodLabel}
                        </p>
                        <p className="mt-1 text-sm text-slate-600">
                          {deliveryDateLabel ? (
                            <>
                              {deliveryDateLabel}
                              <span className="text-slate-400"> · </span>
                            </>
                          ) : null}
                          <span>{timeSlotLabel}</span>
                          <span className="text-slate-400"> · </span>
                          <span className="font-medium text-slate-800">
                            {deliveryChargeText}
                          </span>
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-blue-600 bg-white px-4 py-2 text-sm font-semibold text-blue-800 shadow-none transition hover:bg-blue-50"
                      onClick={() => onChangeDelivery(group)}
                    >
                      <Pencil className="size-3.5" />
                      Change
                    </button>
                  </div>

                  <ul className="space-y-0 divide-y divide-slate-100">
                    {lineItems.map((item, lineItemIndex) => {
                      const lineItemKey = `${item.productId}-${item.sequenceNumber}`;
                      const quantity = item.quantity;
                      const isUpdatingLineItem =
                        updatingLineItemKey === lineItemKey;
                      return (
                        <li
                          key={`${shipmentGroupKey}-${lineItemKey}-${lineItemIndex}`}
                          className="flex flex-wrap items-start gap-4 py-4 first:pt-0 last:pb-0"
                        >
                          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 sm:h-28 sm:w-28">
                            {item.smallImgUrl ? (
                              <img
                                src={item.smallImgUrl}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center px-1 text-center text-[10px] text-slate-400">
                                No image
                              </div>
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div className="min-w-0">
                                <h3 className="text-sm font-semibold leading-snug text-slate-900 sm:text-base">
                                  {item.productName}
                                </h3>
                                {item.sku ? (
                                  <p className="mt-1 font-mono text-xs text-slate-500">
                                    {item.sku}
                                  </p>
                                ) : null}
                              </div>
                              <p className="shrink-0 text-base font-bold tabular-nums text-slate-900">
                                {formatCurrencyAmount(
                                  currencyCode,
                                  item.lineTotal,
                                )}
                              </p>
                            </div>
                            <div className="mt-4 flex flex-wrap items-center gap-3">
                              <span className="text-xs text-slate-500">
                                Quantity
                              </span>
                              <Selector<number>
                                minWrapperClass="min-w-0 shrink-0"
                                className="w-[4.25rem]"
                                options={getQuantityOptions(quantity).map(
                                  (value) => ({
                                    value,
                                    label: String(value),
                                  }),
                                )}
                                value={quantity}
                                isDisabled={isUpdatingLineItem}
                                isClearable={false}
                                placeholder="Qty"
                                onChange={(value) => {
                                  if (value != null && value >= 1)
                                    void handleUpdateLineItemQuantity(
                                      item,
                                      value,
                                    );
                                }}
                              />
                              <button
                                type="button"
                                className="ml-auto inline-flex cursor-pointer rounded-xl p-2.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
                                disabled={isUpdatingLineItem}
                                title="Remove from cart"
                                onClick={() =>
                                  setLineItemDeleteTarget({
                                    item,
                                    title: item.productName,
                                  })
                                }
                              >
                                <Trash2 className="size-5" />
                              </button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })
          )}
        </div>
      </section>

      <RemoveLineItemConfirmDialog
        target={lineItemDeleteTarget}
        busy={updatingLineItemKey != null}
        onClose={() => setLineItemDeleteTarget(null)}
        onConfirm={handleConfirmRemoveLineItem}
      />
    </>
  );
};
