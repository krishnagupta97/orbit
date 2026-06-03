import { forwardRef, useMemo } from "react";
import {
  buildCustomerText,
  buildShippingAddressText,
  displayValue,
  flattenLineItemsForInvoice,
  formatInvoiceDate,
  formatMoney,
  getBreakupAmounts,
  getPaymentDisplayLines,
  INVOICE_LINE_PLACEHOLDER,
} from "./mappers";
import type { InvoiceProps } from "./type";

const Invoice = forwardRef<HTMLDivElement, InvoiceProps>(function Invoice(
  { order },
  ref,
) {
  const currencyRaw = order?.currencyCode;
  const currency =
    typeof currencyRaw === "string" && currencyRaw.trim() !== ""
      ? currencyRaw
      : "AED";

  const rows = useMemo(
    () => (order ? flattenLineItemsForInvoice(order) : []),
    [order],
  );

  const shippingText = useMemo(
    () => (order ? buildShippingAddressText(order.shippingAddress) : "-"),
    [order],
  );
  const customerText = useMemo(
    () => (order ? buildCustomerText(order.senderInfo) : "-"),
    [order],
  );
  const paymentLines = useMemo(
    () => (order ? getPaymentDisplayLines(order) : { line1: "-", line2: "-" }),
    [order],
  );

  const rawOrderIdForHash =
    order?.orderId != null && String(order.orderId) !== ""
      ? String(order.orderId)
      : order?.id != null && String(order.id) !== ""
        ? String(order.id)
        : null;

  const invDate = formatInvoiceDate(order);
  const b = getBreakupAmounts(order);
  const promoCodesRaw = order?.promoCodes;
  const promoCodeSingle =
    typeof order?.promoCode === "string" && order.promoCode.trim() !== ""
      ? order.promoCode.trim()
      : null;
  const couponLabel =
    Array.isArray(promoCodesRaw) && promoCodesRaw.length
      ? promoCodesRaw.map(String).join(", ")
      : promoCodeSingle;

  const formattedDate = invDate;

  return (
    <div
      ref={ref}
      data-order-invoice-root
      className="box-border w-[800px] overflow-visible bg-white p-[30px] font-['Open_Sans',sans-serif] text-sm font-light leading-[18px] text-black"
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300;0,400;0,600;0,700&display=swap"
        rel="stylesheet"
      />

      <div className="mx-auto box-border min-h-[600px] px-[30px] pb-0 pt-[10px] font-['Open_Sans',sans-serif] text-sm font-light leading-[18px]">
        <div className="flex w-full flex-1 flex-row items-start">
          <div className="flex-[6] text-[30px] font-normal uppercase leading-[32px]">
            <div className="flex flex-col items-center justify-center">
              <img
                src="/images/header/fnpMweb.jpg"
                alt="FNP"
                className="h-[50px] w-[100px] object-contain"
                crossOrigin="anonymous"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <p className="m-0 text-sm font-normal leading-[18px] text-[#000000]">
                Ferns N Petals Trading
              </p>
              <p className="m-0 text-xs font-normal leading-[18px] text-[#000000]">
                فيرنس ان بيتالس للتجارة
              </p>
            </div>
          </div>
        </div>

        <div className="my-[10px] flex items-baseline justify-end text-right">
          <p className="m-0 text-sm font-light leading-[18px]">
            Invoice /{" "}
            <strong className="font-bold">
              {rawOrderIdForHash != null ? `#${rawOrderIdForHash} :` : "- :"}
            </strong>
          </p>

          <div className="ml-2 flex flex-col justify-center">
            <strong className="text-sm font-bold leading-[18px]">
              رقمالفاتورة
            </strong>
            <p className="m-0 text-sm font-light leading-[18px]">
              {displayValue(formattedDate)}
            </p>
          </div>
        </div>

        <div className="mb-[15px] flex w-full flex-row items-start">
          <div className="min-w-0 grow basis-0">
            <p className="m-0 text-[13px] font-bold uppercase">
              Shipping address عنوان الشحن
            </p>
            <p className="mt-[5px] whitespace-pre-line leading-[1.5]">
              {shippingText}
            </p>
          </div>

          <div className="min-w-0 grow basis-0">
            <p className="m-0 text-[13px] font-bold uppercase">
              Customer العميل
            </p>
            <p className="mt-[5px] whitespace-pre-line leading-[1.5]">
              {customerText}
            </p>
          </div>

          <div className="mb-[15px] min-w-0 grow basis-0 text-left">
            <p className="m-0 text-[13px] font-bold uppercase">
              Payment method طريقة الدفع
            </p>
            <p className="m-0 text-[13px] font-light leading-[18px]">
              {paymentLines.line1}
            </p>
            <p className="m-0 mt-1 text-[13px] font-light leading-[18px]">
              {paymentLines.line2}
            </p>
          </div>
        </div>

        <hr className="m-0 h-0.5 border-0 border-b-2 border-b-black" />

        <div className="block">
          <div className="mb-2 flex items-center">
            <div className="mr-[30px] flex flex-[8] items-start text-[13px] font-bold uppercase">
              Items
              <br />
              العناصر
            </div>

            <div className="flex flex-[2] items-center justify-end text-right text-[13px] font-bold uppercase">
              Price
              <br />
              السعر
            </div>

            <div className="flex flex-[2] items-center justify-end text-right text-[13px] font-bold uppercase">
              Qty
              <br />
              الكمية
            </div>

            <div className="flex flex-[3] items-center justify-end text-right text-[13px] font-bold uppercase">
              Item total
              <br />
              اجمالي العناصر
            </div>
          </div>

          <table className="w-full border-none" cellPadding={0} cellSpacing={0}>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td className="border-none p-0">
                    <div className="my-[10px] flex items-center">
                      <div className="mr-[15px] min-w-[58px] flex-1">
                        <div className="min-w-[58px]" />
                      </div>
                      <div className="flex-[7]">
                        <p className="m-0 leading-[1.5]">
                          <span className="block">-</span>
                        </p>
                      </div>
                      <div className="flex-[2] text-right text-sm font-light leading-[18px]">
                        -
                      </div>
                      <div className="flex-[2] text-right text-sm font-light leading-[18px]">
                        -
                      </div>
                      <div className="flex-[3] text-right text-sm font-light leading-[18px]">
                        -
                      </div>
                    </div>
                  </td>
                </tr>
              ) : (
                rows.map((r, i) => (
                  <tr key={`inv-line-${i}`}>
                    <td className="border-none p-0">
                      <div className="my-[10px] flex items-center">
                        <div className="mr-[30px] flex flex-[8] items-start">
                          <div className="mr-[15px]">
                            <div className="relative block h-[58px] w-[58px] bg-[#fafbfc] p-0 shadow-[inset_0_0_0_1px_rgba(195,207,216,0.3)]">
                              <img
                                alt=""
                                width={58}
                                height={58}
                                src={r.image || INVOICE_LINE_PLACEHOLDER}
                                crossOrigin="anonymous"
                                className="absolute inset-0 m-auto block max-h-full max-w-full object-cover"
                                onError={(e) => {
                                  e.currentTarget.src =
                                    INVOICE_LINE_PLACEHOLDER;
                                }}
                              />
                            </div>
                          </div>

                          <div>
                            <span>{r.title}</span>
                            {r.variant && <span>{r.variant}</span>}
                            {r.sku && (
                              <span>
                                SKU: {r.sku}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-[2] items-center justify-end text-right">
                          {formatMoney(currency, r.unitPrice, true)}
                        </div>

                        <div className="flex flex-[2] items-center justify-end text-right">
                          {r.quantity}
                        </div>

                        <div className="flex flex-[3] items-center justify-end text-right">
                          {formatMoney(currency, r.lineTotal, true)}
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <hr className="m-0 h-0.5 border-0 border-b-2 border-b-black" />

        <div className="flex w-full flex-row items-start">
          <div className="min-w-0 grow-[2] basis-0" />

          <div className="flex min-w-0 grow basis-0 flex-col gap-2.5">
            <div className="mb-0 flex flex-row items-center text-right">
              <div className="flex-1 text-sm font-light leading-[18px]">
                Subtotal
                <br />
                المجموع الفرعي
              </div>
              <div className="flex-1 text-sm font-light leading-[18px]">
                {formatMoney(currency, b.subtotal)}
              </div>
            </div>

            <div className="mb-0 flex flex-row items-center text-right">
              <div className="flex-1 text-sm font-light leading-[18px]">
                Shipping
                <br />
                الشحن
              </div>
              <div className="flex-1 text-sm font-light leading-[18px]">
                {formatMoney(currency, b.shipping ?? 0)}
              </div>
            </div>

            {b.discount != null && b.discount > 0 ? (
              <div className="mb-0 flex flex-row items-center text-right">
                <div className="flex-1 text-sm font-light leading-[18px]">
                  Discount
                  {couponLabel ? <span>{` (${couponLabel})`}</span> : null}
                  <br />
                  تخفيض
                </div>
                <div className="flex-1 text-sm font-light leading-[18px]">
                  -{formatMoney(currency, b.discount, true)}
                </div>
              </div>
            ) : null}

            {b.tax != null && b.tax > 0 ? (
              <div className="mb-0 flex flex-row items-center text-right">
                <div className="flex-1 text-sm font-light leading-[18px]">
                  VAT %
                </div>
                <div className="flex-1 text-sm font-light leading-[18px]">
                  {formatMoney(currency, b.tax, true)}
                </div>
              </div>
            ) : null}

            <div className="mb-0 flex flex-row items-center text-right">
              <div className="flex-1 text-[13px] font-bold uppercase leading-[18px]">
                Total
                <br />
                الإجمالي
              </div>
              <div className="flex-1 text-[13px] font-bold uppercase leading-[18px]">
                {formatMoney(currency, b.total)}
              </div>
            </div>

            {b.total != null && b.total > 0 ? (
              <div className="mb-2 flex flex-row items-center text-right">
                <div className="flex-1 text-sm font-light leading-[18px]">
                  Total paid
                  <br />
                  الإجمالي المدفوع
                </div>
                <div className="flex-1 text-sm font-light leading-[18px]">
                  {formatMoney(currency, b.total, true)}
                </div>
              </div>
            ) : null}

            <hr className="m-0 h-0.5 border-0 border-b-2 border-b-black" />
          </div>
        </div>

        <div className="static bottom-0 mt-auto w-full p-4 text-center text-sm font-light leading-normal">
          <strong className="font-bold">
            Thank you for shopping with us !
            <br />
            شكرًا لتسوقك معنا
          </strong>
          <br />
          <strong className="font-bold">
            Registered Address
            <br />
            العنوان المسجل
          </strong>
          <p className="mb-[15px] mt-0">
            <strong className="font-bold">
              Building No 40, Street 930, Zone 22, Fereej Bin Mahmoud, Doha,
              Qatar.
              <br />
              مبنى رقم٤٠ ، شارع٩٣٠ ، منطقة٢٢+، فريج بن محمود، الدوحة، قطر
            </strong>
            <br />
            <strong className="font-bold">www.fnp.qa</strong>
          </p>
        </div>
      </div>
    </div>
  );
});

export { Invoice };
export default Invoice;
