import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Trash2 } from "lucide-react";
import { Popup } from "../../../../components/Popup";
import { Button } from "../../../../components/Button";
import type { OrderLineAddon, OrderListLineItem } from "../../OrderList/type";
import type { AutosuggestProduct, EditLineItemsModalProps } from "../type";
import { EditLineItemsAutosuggestField } from "./EditLineItemsAutosuggestField";
import {
  buildOrderEditRequestWithLines,
  getEditLineItemProductDisplayName,
} from "../utils";
import { EditLineItemsProductThumb } from "./EditLineItemsProductThumb";
import { withUpdatedInternalNote } from "./InternalNoteCard";
import { InternalNoteFormSection } from "./InternalNoteFormSection";
import { formatCurrencyAmount } from "../../../../utils/shared";

const normalizeQuantity = (quantity: number): number => {
  const rawQuantity = Number(quantity);
  if (!Number.isFinite(rawQuantity)) return 0;
  return Math.max(0, Math.floor(rawQuantity));
};

export const EditLineItemsModal = ({
  isOpen,
  onClose,
  lines,
  currencyCode,
  saving,
  onSave,
  initialInternalNote,
}: EditLineItemsModalProps) => {
  const [draftLineItems, setDraftLineItems] = useState<OrderListLineItem[]>([]);
  const [internalNote, setInternalNote] = useState("");
  const initialInternalNoteRef = useRef("");
  const formId = useId();

  const handleMainQuantityChange = useCallback(
    (mainIndex: number, quantity: number) => {
      const normalizedQuantity = normalizeQuantity(quantity);
      setDraftLineItems((previousLineItems) =>
        previousLineItems.map((lineItem, currentLineIndex) =>
          currentLineIndex === mainIndex
            ? { ...lineItem, quantity: normalizedQuantity }
            : lineItem,
        ),
      );
    },
    [],
  );

  const handleAddonQuantityChange = useCallback(
    (mainIndex: number, addonIndex: number, quantity: number) => {
      const normalizedQuantity = normalizeQuantity(quantity);
      setDraftLineItems((previousLineItems) =>
        previousLineItems.map((lineItem, currentLineIndex) =>
          currentLineIndex !== mainIndex
            ? lineItem
            : {
                ...lineItem,
                addOns: (lineItem.addOns ?? []).map(
                  (addon, currentAddonIndex) =>
                    currentAddonIndex === addonIndex
                      ? { ...addon, quantity: normalizedQuantity }
                      : addon,
                ),
              },
        ),
      );
    },
    [],
  );

  const handleRemoveMainLine = useCallback((mainIndex: number) => {
    setDraftLineItems((previousLineItems) =>
      previousLineItems.map((lineItem, currentLineIndex) =>
        currentLineIndex === mainIndex
          ? { ...lineItem, quantity: 0 }
          : lineItem,
      ),
    );
  }, []);

  const handleRemoveAddonLine = useCallback(
    (mainIndex: number, addonIndex: number) => {
      setDraftLineItems((previousLineItems) =>
        previousLineItems.map((lineItem, currentLineIndex) =>
          currentLineIndex !== mainIndex
            ? lineItem
            : {
                ...lineItem,
                addOns: (lineItem.addOns ?? []).map(
                  (addon, currentAddonIndex) =>
                    currentAddonIndex === addonIndex
                      ? { ...addon, quantity: 0 }
                      : addon,
                ),
              },
        ),
      );
    },
    [],
  );

  const handleAddMainProduct = useCallback((product: AutosuggestProduct) => {
    const newLineItem: OrderListLineItem = {
      productId: product.productId,
      productName: getEditLineItemProductDisplayName(product),
      sku: product.sku,
      quantity: 1,
      imageUrl: product.smallImageUrl,
      unitPrice: product.price,
      addOns: [],
    };
    setDraftLineItems((previousLineItems) => [
      ...previousLineItems,
      newLineItem,
    ]);
  }, []);

  const handleAddAddonProduct = useCallback(
    (mainIndex: number, product: AutosuggestProduct) => {
      const newAddon: OrderLineAddon = {
        productId: product.productId,
        productName: getEditLineItemProductDisplayName(product),
        sku: product.sku,
        quantity: 1,
        imageUrl: product.smallImageUrl,
        unitPrice: product.price,
      };
      setDraftLineItems((previousLineItems) =>
        previousLineItems.map((lineItem, currentLineIndex) =>
          currentLineIndex !== mainIndex
            ? lineItem
            : {
                ...lineItem,
                addOns: [...(lineItem.addOns ?? []), newAddon],
              },
        ),
      );
    },
    [],
  );

  const handleSaveLineItems = async (e: React.FormEvent) => {
    e.preventDefault();
    if (draftLineItems.length === 0) return;
    await onSave(
      withUpdatedInternalNote(
        buildOrderEditRequestWithLines(draftLineItems),
        internalNote,
        initialInternalNoteRef.current,
      ),
    );
  };

  useEffect(() => {
    if (!isOpen) return;
    const frameId = window.requestAnimationFrame(() => {
      setDraftLineItems(structuredClone(lines));
      const initialNote = initialInternalNote?.trim() ?? "";
      initialInternalNoteRef.current = initialNote;
      setInternalNote(initialNote);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [isOpen, lines, initialInternalNote]);

  return (
    <Popup
      isOpen={isOpen}
      onClose={onClose}
      title="Edit line items"
      size="xlarge"
      footer={
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form={formId}
            variant="primary"
            disabled={saving}
          >
            {saving ? "Saving…" : "Save"}
          </Button>
        </div>
      }
    >
      <form id={formId} onSubmit={handleSaveLineItems} className="space-y-5">
        <EditLineItemsAutosuggestField
          productType="MAIN"
          label="Add main product"
          placeholder="Type product name, title, or SKU…"
          disabled={saving}
          onProductSelect={handleAddMainProduct}
        />

        <div className="space-y-4 pr-1">
          {draftLineItems.length === 0 ? (
            <p className="text-sm text-slate-500 italic">No line items</p>
          ) : draftLineItems.every(
              (lineItem) => (lineItem.quantity ?? 0) === 0,
            ) ? (
            <p className="text-sm text-slate-500 italic">
              All lines marked for removal. Save to apply, or cancel to keep the
              order as-is.
            </p>
          ) : (
            draftLineItems.map((lineItem, mainIndex) => {
              if ((lineItem.quantity ?? 0) === 0) return null;
              const addOns = lineItem.addOns ?? [];
              return (
                <div
                  key={`line-${mainIndex}-${lineItem.productId ?? ""}`}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-4 transition-colors"
                >
                  <div className="flex gap-4 items-start">
                    <EditLineItemsProductThumb src={lineItem.imageUrl} />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-base leading-snug text-slate-900">
                        {lineItem.productName}
                      </p>
                      {lineItem.orderItemId != null ? (
                        <p className="mt-1 text-[11px] text-slate-500">
                          Order item #{lineItem.orderItemId}
                        </p>
                      ) : null}
                      {lineItem.sku ? (
                        <p className="mt-1 text-sm text-slate-600">
                          <span className="font-semibold text-slate-500">
                            SKU
                          </span>{" "}
                          <span className="font-mono">{lineItem.sku}</span>
                        </p>
                      ) : null}
                      <p className="mt-1 text-sm font-semibold tabular-nums text-slate-800">
                        {formatCurrencyAmount(currencyCode, lineItem.unitPrice)}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0 pt-0.5">
                      <div className="flex items-end gap-2">
                        <div>
                          <label className="block text-[10px] font-semibold uppercase text-slate-500 mb-0.5 text-right">
                            Qty
                          </label>
                          <input
                            type="number"
                            min={0}
                            value={lineItem.quantity}
                            onChange={(e) =>
                              handleMainQuantityChange(
                                mainIndex,
                                Number(e.target.value),
                              )
                            }
                            disabled={saving}
                            placeholder="Qty"
                            title="Quantity for this line"
                            className="w-[4.5rem] rounded-lg border border-gray-200 px-2 py-2 text-sm tabular-nums text-right focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                          />
                        </div>
                        <Button
                          type="button"
                          variant="iconDanger"
                          aria-label="Set quantity to zero (remove on save)"
                          disabled={saving}
                          onClick={() => handleRemoveMainLine(mainIndex)}
                          className="self-end"
                        >
                          <Trash2 className="size-4" aria-hidden />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-200/80 pt-3 space-y-2">
                    <p className="text-xs font-semibold text-slate-600">
                      Add-ons
                    </p>
                    {addOns.every((addon) => (addon.quantity ?? 0) === 0) ? (
                      <p className="text-xs text-slate-500">None</p>
                    ) : (
                      <ul className="space-y-2">
                        {addOns.map((addon, addonIndex) =>
                          (addon.quantity ?? 0) === 0 ? null : (
                            <li
                              key={`addon-${mainIndex}-${addonIndex}-${addon.productId}`}
                              className="rounded-lg border border-slate-100 bg-white px-3 py-3"
                            >
                              <div className="flex gap-3 items-start">
                                <EditLineItemsProductThumb
                                  src={addon.imageUrl}
                                  compact
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="text-sm font-semibold leading-snug text-slate-800">
                                    {addon.productName}
                                  </p>
                                  {addon.sku ? (
                                    <p className="mt-0.5 text-xs text-slate-600">
                                      <span className="font-semibold text-slate-500">
                                        SKU
                                      </span>{" "}
                                      <span className="font-mono">
                                        {addon.sku}
                                      </span>
                                    </p>
                                  ) : null}
                                  <p className="mt-0.5 text-sm font-medium tabular-nums text-slate-800">
                                    {formatCurrencyAmount(
                                      currencyCode,
                                      addon.unitPrice,
                                    )}
                                  </p>
                                </div>
                                <div className="flex items-end gap-2 shrink-0">
                                  <div>
                                    <label className="block text-[10px] font-semibold uppercase text-slate-500 mb-0.5 text-right">
                                      Qty
                                    </label>
                                    <input
                                      type="number"
                                      min={0}
                                      value={addon.quantity}
                                      onChange={(e) =>
                                        handleAddonQuantityChange(
                                          mainIndex,
                                          addonIndex,
                                          Number(e.target.value),
                                        )
                                      }
                                      disabled={saving}
                                      placeholder="Qty"
                                      title="Quantity for this add-on"
                                      className="w-[4rem] rounded-lg border border-gray-200 px-2 py-1.5 text-sm tabular-nums text-right focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                                    />
                                  </div>
                                  <Button
                                    type="button"
                                    variant="iconDanger"
                                    aria-label="Set add-on quantity to zero"
                                    disabled={saving}
                                    onClick={() =>
                                      handleRemoveAddonLine(
                                        mainIndex,
                                        addonIndex,
                                      )
                                    }
                                    className="self-end"
                                  >
                                    <Trash2 className="size-4" aria-hidden />
                                  </Button>
                                </div>
                              </div>
                            </li>
                          ),
                        )}
                      </ul>
                    )}
                    <EditLineItemsAutosuggestField
                      productType="ADDON"
                      label="Add add-on"
                      placeholder="Type add-on name or SKU…"
                      disabled={saving}
                      onProductSelect={(product) =>
                        handleAddAddonProduct(mainIndex, product)
                      }
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>

        <InternalNoteFormSection
          value={internalNote}
          onChange={setInternalNote}
          disabled={saving}
        />
      </form>
    </Popup>
  );
};
