import type { OrderListLineItem, OrderLineAddon } from "../OrderList/type";
import type {
  AddonLineRequest,
  AutosuggestProduct,
  OrderEditLineRequest,
  OrderEditRequest,
} from "./type";

export function lineItemToEditRequest(
  lineItem: OrderListLineItem,
  opts?: { personalizedDetailMap?: Record<string, unknown> },
): OrderEditLineRequest {
  const line: OrderEditLineRequest = {
    productId: lineItem.productId,
    quantity: lineItem.quantity,
    itemType: "MAIN",
    addons: (lineItem.addOns ?? []).map(
      (addon: OrderLineAddon): AddonLineRequest => ({
        productId: addon.productId!,
        quantity: addon.quantity!,
      }),
    ),
  };
  if (lineItem.orderItemId != null) {
    line.orderItemId = lineItem.orderItemId;
  }
  if (opts?.personalizedDetailMap) {
    line.personalizedDetailMap = opts.personalizedDetailMap;
  }
  return line;
}

export function buildOrderEditRequestWithLines(
  rows: OrderListLineItem[],
  personalize?: {
    lineIndex: number;
    personalizedDetailMap: Record<string, unknown>;
  } | null,
): OrderEditRequest {
  return {
    lines: rows.map((lineItem, index) => {
      if (personalize && index === personalize.lineIndex) {
        return lineItemToEditRequest(lineItem, {
          personalizedDetailMap: personalize.personalizedDetailMap,
        });
      }
      return lineItemToEditRequest(lineItem);
    }),
  };
}

export const getEditLineItemProductDisplayName = (
  product: AutosuggestProduct,
): string => product.productName?.en ?? product.productName?.ar ?? "";
