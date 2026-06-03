import { useId, useState } from "react";
import { Button } from "../../../../components/Button";
import { Popup } from "../../../../components/Popup";
import type { OrderBatchReasonModalProps } from "../type";

export const BatchReasonModal = ({
  open,
  action,
  saving,
  onClose,
  orderIds,
  onSubmit,
}: OrderBatchReasonModalProps) => {
  const [reason, setReason] = useState("");
  const formId = useId();

  const title =
    action === "REJECT"
      ? "Reject orders"
      : action === "CANCEL"
        ? "Cancel orders"
        : "Mark attempted";

  return (
    <Popup
      isOpen={open}
      onClose={onClose}
      title={title}
      size="medium"
      footer={
        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form={formId}
            variant="primary"
            disabled={saving}
          >
            {saving ? "Saving…" : "Apply"}
          </Button>
        </div>
      }
    >
      <form
        id={formId}
        className="space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          await onSubmit(action, reason);
          onClose();
        }}
      >
        <p className="text-sm text-gray-600">
          Applying to {orderIds.length} order(s). Reason is optional unless your
          process requires it.
        </p>
        <div>
          <label className="mb-1 block text-sm font-semibold text-gray-700">
            Reason
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
            placeholder="Optional note for this batch"
          />
        </div>
      </form>
    </Popup>
  );
};
