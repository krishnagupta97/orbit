import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { toast } from "react-toastify";
import { put } from "../../../../service/networkHandler";
import { ORDER_BASE_URL } from "../../../../service/endpoints";
import { Button } from "../../../../components/Button";
import { ConfirmDialogBox } from "../../../../components/ConfirmDialogBox";
import type {
  AdminOrdersBatchAction,
  AdminOrdersBatchUpdateRequest,
  OrderBatchStatusMenuConfirmState,
  OrderBatchStatusMenuModalState,
  OrderBatchStatusMenuProps,
} from "../type";
import { ORDER_BATCH_STATUS_MENU_ITEMS } from "../static";
import { AssignDriverModal } from "./AssignDriverModal";
import { AssignVendorModal } from "./AssignVendorModal";
import { BatchReasonModal } from "./BatchReasonModal";
import { DeliveryProofModal } from "./DeliveryProofModal";

export const BatchStatusMenu = ({
  selectedOrderIds,
  onCompleted,
  triggerLabel = "Status",
  triggerClassName,
  triggerVariant = "secondary",
}: OrderBatchStatusMenuProps) => {
  const menuRef = useRef<HTMLDivElement>(null);

  const [showDropdownMenu, setShowDropdownMenu] = useState(false);
  const [saving, setSaving] = useState(false);
  const [modal, setModal] = useState<OrderBatchStatusMenuModalState | null>(
    null,
  );
  const [batchConfirmation, setBatchConfirmation] =
    useState<OrderBatchStatusMenuConfirmState | null>(null);

  const orderIds = useMemo(
    () => Array.from(selectedOrderIds),
    [selectedOrderIds, selectedOrderIds.size],
  );

  const hasSelection = orderIds.length > 0;

  const handleSubmitBatch = useCallback(
    async (body: AdminOrdersBatchUpdateRequest): Promise<boolean> => {
      setSaving(true);
      try {
        await put(`${ORDER_BASE_URL}/batch`, body);
        toast.success(
          body.orderIds.length === 1 ? "Order updated" : "Orders updated",
        );
        setShowDropdownMenu(false);
        setModal(null);
        onCompleted();
        return true;
      } catch (e: unknown) {
        toast.error(e instanceof Error ? e.message : "Batch update failed");
        return false;
      } finally {
        setSaving(false);
      }
    },
    [onCompleted],
  );

  const handleShowBatchConfirmation = useCallback(
    (body: AdminOrdersBatchUpdateRequest) => {
      const label =
        ORDER_BATCH_STATUS_MENU_ITEMS.find((m) => m.action === body.action)
          ?.label ?? body.action;
      setShowDropdownMenu(false);
      const count = body.orderIds.length;
      const message =
        count === 1
          ? `${label} will be applied to this order.`
          : `${label} will be applied to ${count} selected order(s).`;
      setBatchConfirmation({
        title: "Confirm batch update",
        message,
        body,
      });
    },
    [],
  );

  const handleActionSelect = (action: AdminOrdersBatchAction) => {
    if (!hasSelection) {
      toast.warn("Select at least one order");
      return;
    }
    if (
      action === "ACCEPT" ||
      action === "MARK_PRINTED" ||
      action === "OUT_FOR_DELIVERY"
    ) {
      handleShowBatchConfirmation({ action, orderIds });
      return;
    }
    if (action === "ASSIGN_VENDOR") {
      setShowDropdownMenu(false);
      setModal({ type: "vendor" });
      return;
    }
    if (action === "ASSIGN_DRIVER") {
      setShowDropdownMenu(false);
      setModal({ type: "driver" });
      return;
    }
    if (action === "REJECT") {
      setShowDropdownMenu(false);
      setModal({ type: "reason", action: "REJECT" });
      return;
    }
    if (action === "CANCEL") {
      setShowDropdownMenu(false);
      setModal({ type: "reason", action: "CANCEL" });
      return;
    }
    if (action === "ATTEMPTED") {
      setShowDropdownMenu(false);
      setModal({ type: "reason", action: "ATTEMPTED" });
      return;
    }
    if (action === "DELIVERED") {
      setShowDropdownMenu(false);
      setModal({ type: "proof" });
    }
  };

  useEffect(() => {
    if (!showDropdownMenu) return;
    const close = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowDropdownMenu(false);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [showDropdownMenu]);

  return (
    <>
      <div className="relative" ref={menuRef}>
        <Button
          type="button"
          variant={triggerVariant}
          size="sm"
          disabled={saving}
          className={[
            "inline-flex items-center gap-2 whitespace-nowrap",
            triggerClassName?.trim() ?? "",
          ]
            .filter(Boolean)
            .join(" ")}
          onClick={() => setShowDropdownMenu((show) => !show)}
        >
          {triggerLabel}
          <ChevronDown
            className={`size-4 shrink-0 transition-transform ${showDropdownMenu ? "rotate-180" : ""}`}
            aria-hidden
          />
        </Button>

        {showDropdownMenu ? (
          <div
            className="absolute right-0 top-full z-[100] mt-2 min-w-[14rem] rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg shadow-slate-200/80 ring-1 ring-slate-900/5"
            role="menu"
          >
            {ORDER_BATCH_STATUS_MENU_ITEMS.map(({ action, label }) => (
              <button
                key={action}
                type="button"
                role="menuitem"
                disabled={!hasSelection || saving}
                className="flex w-full cursor-pointer items-center px-4 py-2.5 text-left text-sm font-medium text-gray-800 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                onClick={() => handleActionSelect(action)}
              >
                {label}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <ConfirmDialogBox
        isOpen={batchConfirmation != null}
        onClose={() => !saving && setBatchConfirmation(null)}
        title={batchConfirmation?.title}
        message={batchConfirmation?.message}
        primaryButton={{
          text: "Confirm",
          variant: "primary",
          loading: saving,
          keepOpen: true,
          onClick: async () => {
            if (!batchConfirmation) return;
            const ok = await handleSubmitBatch(batchConfirmation.body);
            if (ok) setBatchConfirmation(null);
          },
        }}
        secondaryButton={{
          text: "Cancel",
          variant: "secondary",
          disabled: saving,
        }}
      />

      <AssignVendorModal
        open={modal?.type === "vendor"}
        saving={saving}
        onClose={() => setModal(null)}
        orderIds={orderIds}
        onSubmit={(vendorId) =>
          handleShowBatchConfirmation({
            action: "ASSIGN_VENDOR",
            orderIds,
            vendorId,
          })
        }
      />
      <AssignDriverModal
        open={modal?.type === "driver"}
        saving={saving}
        onClose={() => setModal(null)}
        orderIds={orderIds}
        onSubmit={(driverId) =>
          handleShowBatchConfirmation({
            action: "ASSIGN_DRIVER",
            orderIds,
            driverId,
          })
        }
      />
      <BatchReasonModal
        key={`reason-${modal?.type === "reason" ? modal.action : "closed"}`}
        open={modal?.type === "reason"}
        action={modal?.type === "reason" ? modal.action : "REJECT"}
        saving={saving}
        onClose={() => setModal(null)}
        orderIds={orderIds}
        onSubmit={(action, reason) =>
          handleShowBatchConfirmation({
            action,
            orderIds,
            ...(reason.trim() ? { reason: reason.trim() } : {}),
          })
        }
      />
      <DeliveryProofModal
        key={modal?.type === "proof" ? "proof-open" : "proof-closed"}
        open={modal?.type === "proof"}
        saving={saving}
        onClose={() => setModal(null)}
        orderIds={orderIds}
        onSubmit={(deliveryProof) =>
          handleShowBatchConfirmation({
            action: "DELIVERED",
            orderIds,
            ...(deliveryProof.trim()
              ? { deliveryProof: deliveryProof.trim() }
              : {}),
          })
        }
      />
    </>
  );
};
