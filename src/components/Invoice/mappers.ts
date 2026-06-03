import type {
  DeliveryAddress,
  OrderGroupResponse,
} from "../../pages/Order/OrderList/type";

const HYPHEN = "-";

export type InvoiceOrderLike = Record<string, unknown> | null | undefined;

export function displayValue(v: unknown): string {
  if (v == null) return HYPHEN;
  if (typeof v === "string") {
    const t = v.trim();
    return t === "" ? HYPHEN : t;
  }
  if (typeof v === "number" && Number.isNaN(v)) return HYPHEN;
  return String(v);
}

export function getOrderInvoiceId(order: InvoiceOrderLike): string {
  if (!order) return HYPHEN;
  const id = order.orderId ?? order.id;
  return displayValue(id);
}

function parseDate(raw: unknown): Date | null {
  if (raw == null) return null;
  if (raw instanceof Date) return Number.isNaN(raw.getTime()) ? null : raw;
  if (typeof raw === "number") {
    const d = new Date(raw);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  if (typeof raw === "string" && raw.trim() !== "") {
    const d = new Date(raw);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  return null;
}

export function formatInvoiceDate(order: InvoiceOrderLike): string {
  if (!order) return HYPHEN;
  const d = parseDate(
    order.orderPlacedDate ?? order.orderDateTime ?? order.createdAt,
  );
  if (!d) return HYPHEN;
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const y = d.getFullYear();
  return `${m}/${day}/${y}`;
}

export function buildShippingAddressText(address: unknown): string {
  if (!address || typeof address !== "object") return HYPHEN;
  const a = address as Record<string, unknown>;
  const name = [a.firstName, a.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();

  const formattedLines =
    typeof a.formattedArea === "string" && a.formattedArea
      ? a.formattedArea
          .split(",")
          .map((part: string) => part.trim())
          .filter(Boolean)
      : [];

  const finalLines = [name, ...formattedLines].filter(Boolean);

  if (finalLines.length === 0) return HYPHEN;

  return finalLines.join(",\n");
}

export function buildCustomerText(senderInfo: unknown): string {
  if (!senderInfo || typeof senderInfo !== "object") return HYPHEN;
  const s = senderInfo as Record<string, unknown>;
  const name = (s.name && String(s.name).trim()) || "";
  const email = (s.email && String(s.email).trim()) || "";
  const phone = (s.phone && String(s.phone).trim()) || "";
  const dial = (s.dialCode && String(s.dialCode).trim()) || "";
  const phoneLine = [dial, phone].filter(Boolean).join(" ");
  const parts = [name, email, phoneLine].filter((p) => p !== "");
  if (parts.length === 0) return HYPHEN;
  return parts.join("\n");
}

export function buildPaymentText(order: InvoiceOrderLike): string {
  if (!order) return HYPHEN;
  const method =
    order.paymentMode ?? order.paymentMethod ?? order.paymentType ?? null;
  const status = order.paymentStatus;
  const parts = [
    method && String(method).trim(),
    status && String(status).trim(),
  ].filter(Boolean);
  if (parts.length === 0) return HYPHEN;
  return parts.join(" — ");
}

const WALKIN_CASH_LINES = {
  line1: "Walk-in زيارة مباشرة",
  line2: "Payment by Cash الدفع نقداً",
};

export function getPaymentDisplayLines(order: InvoiceOrderLike): {
  line1: string;
  line2: string;
} {
  if (!order) return { line1: HYPHEN, line2: HYPHEN };
  const methodRaw =
    order.paymentMode ?? order.paymentMethod ?? order.paymentType;
  const method = methodRaw != null ? String(methodRaw).trim() : "";
  const u = method.toUpperCase();
  if (
    u === "CASH" ||
    u === "COD" ||
    u.includes("WALK") ||
    u === "IN_STORE" ||
    u === "WALK-IN" ||
    u === "WALKIN"
  ) {
    return { ...WALKIN_CASH_LINES };
  }
  const combined = buildPaymentText(order);
  if (combined === HYPHEN) return { line1: HYPHEN, line2: HYPHEN };
  const parts = combined.split(" — ");
  if (parts.length >= 2) {
    return { line1: parts[0].trim(), line2: parts.slice(1).join(" — ").trim() };
  }
  return { line1: combined, line2: HYPHEN };
}

export function getBreakupAmounts(order: InvoiceOrderLike): {
  subtotal: number | null;
  shipping: number | null;
  discount: number | null;
  tax: number | null;
  total: number | null;
} {
  const pb = order?.priceBreakup as Record<string, unknown> | undefined;
  if (!pb || typeof pb !== "object") {
    return {
      subtotal: null,
      shipping: null,
      discount: null,
      tax: null,
      total: null,
    };
  }
  const sub =
    firstNumber(pb.subtotal, pb.subTotal, pb.totalProductPrice) ?? null;
  const ship =
    firstNumber(
      pb.shippingAmount,
      pb.deliveryFee,
      pb.shippingTotal,
    ) ?? null;
  const disc = firstNumber(pb.discountAmount, pb.discountTotal) ?? null;
  const tax = firstNumber(pb.taxAmount, pb.taxTotal) ?? null;
  const total = firstNumber(pb.grandTotal) ?? null;
  return { subtotal: sub, shipping: ship, discount: disc, tax, total };
}

function firstNumber(...values: unknown[]): number | null {
  for (const v of values) {
    if (v == null) continue;
    const n = Number(v);
    if (!Number.isNaN(n)) return n;
  }
  return null;
}

export const INVOICE_LINE_PLACEHOLDER =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="58" height="58"><rect fill="#fafbfc" width="58" height="58" stroke="#c3cfd8"/></svg>',
  );

export interface InvoiceLineRow {
  kind: "main" | "addon";
  title: string;
  variant: string;
  sku: string;
  image: string;
  quantity: number;
  unitPrice: number | null;
  lineTotal: number | null;
  mrp: number | null;
  showMrp: boolean;
}

export function flattenLineItemsForInvoice(
  order: InvoiceOrderLike,
): InvoiceLineRow[] {
  const items = (order?.items ?? order?.orderItems ?? []) as unknown[];
  if (!Array.isArray(items) || items.length === 0) return [];

  const rows: InvoiceLineRow[] = [];
  for (const raw of items) {
    const item = raw as Record<string, unknown>;
    const q = Math.max(1, Number(item.quantity) || 1);
    const unit = item.unitPrice != null ? Number(item.unitPrice) : null;
    const mrp = item.mrp != null ? Number(item.mrp) : null;
    const line =
      item.lineTotal != null
        ? Number(item.lineTotal)
        : item.totalPrice != null
          ? Number(item.totalPrice)
          : unit != null
            ? unit * q
            : null;

    const mainImgRaw =
      item.productImageUrl != null
        ? String(item.productImageUrl).trim()
        : "";
    const mainImgAlt =
      item.imageUrl != null ? String(item.imageUrl).trim() : "";
    const mainImage =
      mainImgRaw !== ""
        ? mainImgRaw
        : mainImgAlt !== ""
          ? mainImgAlt
          : INVOICE_LINE_PLACEHOLDER;

    rows.push({
      kind: "main",
      title: lineItemTitle(item.productName, item.name),
      variant: item.variant && String(item.variant) ? String(item.variant) : "",
      sku: item.sku && String(item.sku).trim() ? String(item.sku) : "",
      image: mainImage,
      quantity: q,
      unitPrice: unit,
      lineTotal: line,
      mrp,
      showMrp: mrp != null && unit != null && mrp > unit,
    });

    const addOns = item.addOns || item.addons || [];
    if (Array.isArray(addOns)) {
      for (const addRaw of addOns) {
        const add = addRaw as Record<string, unknown>;
        const aq = Math.max(1, Number(add.quantity) || 1);
        const aUnit =
          add.unitPrice != null
            ? Number(add.unitPrice)
            : add.price != null
              ? Number(add.price)
              : null;
        const aMrp = add.mrp != null ? Number(add.mrp) : null;
        const aLine = aUnit != null ? aUnit * aq : null;
        const aName = add.productName || add.name || "Add-on";
        const aImg =
          add.productImageUrl ||
          add.smallImgUrl ||
          add.image ||
          add.imageUrl ||
          INVOICE_LINE_PLACEHOLDER;
        rows.push({
          kind: "addon",
          title: String(aName),
          variant: "",
          sku: "",
          image: String(aImg),
          quantity: aq,
          unitPrice: aUnit,
          lineTotal: aLine,
          mrp: aMrp,
          showMrp: aMrp != null && aUnit != null && aMrp > aUnit,
        });
      }
    }
  }
  return rows;
}

function lineItemTitle(a: unknown, b: unknown): string {
  const s =
    a != null && String(a).trim()
      ? String(a)
      : b != null && String(b).trim()
        ? String(b)
        : "";
  return s || HYPHEN;
}

export function formatMoney(
  currency: string,
  amount: unknown,
  zeroOk = true,
): string {
  const c = (currency && String(currency).toUpperCase()) || "AED";
  if (amount == null || Number.isNaN(Number(amount))) return HYPHEN;
  const n = Number(amount);
  if (!zeroOk && n === 0) return HYPHEN;
  if (c === "QAR") {
    const num = n.toLocaleString("en-QA", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `QAR ${num}`;
  }
  return `${c} ${n.toFixed(2)}`;
}

function formatDeliveryLines(addr?: DeliveryAddress): string[] {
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
}

export function normalizeOrderGroupForInvoice(
  order: OrderGroupResponse,
): Record<string, unknown> {
  const da = order.deliveryAddress;
  const addressLines = formatDeliveryLines(da);
  const formattedArea = [
    order.recipientPhone?.trim(),
    order.city?.trim(),
    addressLines.join(", "),
  ]
    .filter(Boolean)
    .join(", ");

  const rn = order.recipientName?.trim() ?? "";
  const nameTokens = rn.split(/\s+/).filter(Boolean);
  const firstName = nameTokens[0] ?? "";
  const lastName = nameTokens.slice(1).join(" ");

  const promoTrimmed =
    typeof order.promoCode === "string" ? order.promoCode.trim() : "";

  return {
    orderId: order.orderId,
    id: order.orderId,
    currencyCode: order.currencyCode,
    createdAt: order.createdAt,
    paymentStatus: order.paymentStatus,
    senderInfo: order.senderInfo,
    priceBreakup: order.priceBreakup,
    items: order.items ?? [],
    ...(promoTrimmed ? { promoCodes: [promoTrimmed] } : {}),
    shippingAddress: {
      firstName,
      lastName,
      formattedArea,
    },
  };
}
