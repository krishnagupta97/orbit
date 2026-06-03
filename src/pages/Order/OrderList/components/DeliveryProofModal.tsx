import { useId, useState } from "react";
import { Button } from "../../../../components/Button";
import { Popup } from "../../../../components/Popup";
import type { OrderBatchProofModalProps } from "../type";

export const DeliveryProofModal = ({
  open,
  saving,
  onClose,
  orderIds,
  onSubmit,
}: OrderBatchProofModalProps) => {
  const [proof, setProof] = useState("");
  const formId = useId();

  return (
    <Popup
      isOpen={open}
      onClose={onClose}
      title="Mark delivered"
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
          await onSubmit(proof);
          onClose();
        }}
      >
        <p className="text-sm text-gray-600">
          Applying to {orderIds.length} order(s).
        </p>
        <div>
          <label className="mb-1 block text-sm font-semibold text-gray-700">
            Delivery proof URL (optional)
          </label>
          <input
            value={proof}
            onChange={(e) => setProof(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
            placeholder="https://…"
          />
        </div>
      </form>
    </Popup>
  );
};
