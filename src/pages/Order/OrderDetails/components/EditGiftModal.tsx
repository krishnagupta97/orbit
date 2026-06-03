import { useEffect, useId, useRef, useState } from "react";
import { Popup } from "../../../../components/Popup";
import { Button } from "../../../../components/Button";
import type { EditGiftModalProps } from "../type";
import { withUpdatedInternalNote } from "./InternalNoteCard";
import { InternalNoteFormSection } from "./InternalNoteFormSection";

export const EditGiftModal = ({
  isOpen,
  onClose,
  order,
  saving,
  onSave,
}: EditGiftModalProps) => {
  const [message, setMessage] = useState("");
  const [internalNote, setInternalNote] = useState("");
  const internalNoteInitialRef = useRef("");
  const formId = useId();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(
      withUpdatedInternalNote(
        {
          messageCardInfo: {
            message: message.trim(),
            senderName: null,
            receiverName: null,
          },
        },
        internalNote,
        internalNoteInitialRef.current,
      ),
    );
  };

  useEffect(() => {
    if (!isOpen) return;
    const g = order.messageCardInfo;
    setMessage(g?.message?.trim() ?? "");
    const inv = order.internalNote?.trim() ?? "";
    internalNoteInitialRef.current = inv;
    setInternalNote(inv);
  }, [isOpen, order]);

  return (
    <Popup
      isOpen={isOpen}
      onClose={onClose}
      title="Edit message card"
      size="medium"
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
      <form id={formId} onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Message
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            placeholder="Personal message for the recipient…"
            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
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
