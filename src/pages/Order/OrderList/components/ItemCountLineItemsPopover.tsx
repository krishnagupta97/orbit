import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import type { OrderListLineItem } from "../type";

const HOVER_CLOSE_MS = 180;

export const ItemCountLineItemsPopover = ({
  count,
  currencyCode,
  lineItems,
}: {
  count: number;
  currencyCode: string;
  lineItems: OrderListLineItem[];
}) => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });

  const clearCloseTimeout = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const schedulePopoverClose = () => {
    clearCloseTimeout();
    closeTimerRef.current = setTimeout(() => setOpen(false), HOVER_CLOSE_MS);
  };

  const updatePopoverPosition = () => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos({
      top: r.bottom + 8,
      left: r.left + r.width / 2,
    });
  };

  useEffect(() => () => clearCloseTimeout(), []);

  if (count === 0) {
    return <span className="font-semibold tabular-nums">0</span>;
  }

  const panel =
    open &&
    lineItems.length > 0 &&
    createPortal(
      <div
        className="fixed z-[200] w-[min(calc(100vw-24px),22rem)] rounded-lg border border-gray-200 bg-white py-2 pl-2 pr-1 shadow-xl"
        style={{
          top: pos.top,
          left: pos.left,
          transform: "translateX(-50%)",
        }}
        onMouseEnter={clearCloseTimeout}
        onMouseLeave={() => setOpen(false)}
      >
        <div className="max-h-[min(70vh,20rem)] space-y-2 overflow-y-auto pr-1">
          {lineItems.map((f, lineIdx) => (
            <div
              key={`${lineIdx}-${f.productId ?? f.sku ?? ""}`}
              className="border-b border-gray-100 pb-2 last:border-b-0 last:pb-0"
            >
              <div className="flex gap-2">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md border border-gray-100 bg-gray-50">
                  {f.imageUrl && (
                    <img
                      src={f.imageUrl}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold leading-snug text-gray-900">
                    {f.productName?.trim() || "—"}
                  </div>
                  {f.sku?.trim() ? (
                    <div className="mt-0.5 truncate font-mono text-[10px] text-gray-500">
                      {f.sku}
                    </div>
                  ) : null}
                  <div className="mt-1 flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-semibold tabular-nums text-gray-800">
                      {currencyCode && f.lineTotal != null
                        ? `${currencyCode} ${Number(f.lineTotal).toFixed(2)}`
                        : "—"}
                    </span>
                    <span className="shrink-0 font-bold tabular-nums text-gray-900">
                      ×{f.quantity ?? "—"}
                    </span>
                  </div>
                </div>
              </div>
              {(f.addOns ?? []).length > 0 ? (
                <div className="mt-2 ml-1 rounded-md bg-gray-50 py-1.5 pl-2 pr-1">
                  <div className="mb-1 text-[9px] font-bold uppercase tracking-wide text-gray-500">
                    Add ons
                  </div>
                  <ul className="space-y-1.5">
                    {(f.addOns ?? []).map((a, i) => (
                      <li
                        key={`${lineIdx}-a-${i}-${a.productId ?? a.sku ?? ""}`}
                        className="flex gap-2"
                      >
                        <div className="h-9 w-9 shrink-0 overflow-hidden rounded border border-gray-100 bg-white">
                          {a.imageUrl && (
                            <img
                              src={a.imageUrl}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[11px] font-medium leading-tight text-gray-900">
                            {a.productName?.trim() || "—"}
                          </div>
                          <div className="mt-0.5 flex items-center justify-between gap-2 text-[10px]">
                            <span className="font-semibold tabular-nums text-gray-700">
                              {currencyCode && a.lineTotal != null
                                ? `${currencyCode} ${Number(a.lineTotal).toFixed(2)}`
                                : "—"}
                            </span>
                            <span className="shrink-0 font-bold tabular-nums text-gray-900">
                              ×{a.quantity ?? "—"}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>,
      document.body,
    );

  return (
    <>
      <div
        ref={triggerRef}
        className="inline-flex min-h-5 min-w-5 cursor-default justify-center"
        onMouseEnter={() => {
          clearCloseTimeout();
          updatePopoverPosition();
          setOpen(true);
        }}
        onMouseLeave={schedulePopoverClose}
      >
        <span className="font-semibold tabular-nums underline decoration-dotted decoration-gray-400 underline-offset-2">
          {count}
        </span>
      </div>
      {panel}
    </>
  );
};
