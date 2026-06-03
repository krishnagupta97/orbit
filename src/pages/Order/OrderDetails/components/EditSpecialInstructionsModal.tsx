import { useEffect, useId, useRef, useState } from "react";
import { Popup } from "../../../../components/Popup";
import { Button } from "../../../../components/Button";
import type { EditSpecialInstructionsModalProps } from "../type";
import { withUpdatedInternalNote } from "./InternalNoteCard";
import { InternalNoteFormSection } from "./InternalNoteFormSection";

export const EditSpecialInstructionsModal = ({
  isOpen,
  onClose,
  order,
  saving,
  onSave,
}: EditSpecialInstructionsModalProps) => {
  const internalNoteInitialRef = useRef("");
  const formId = useId();

  const [text, setText] = useState("");
  const [internalNote, setInternalNote] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(
      withUpdatedInternalNote(
        { specialInstructions: text },
        internalNote,
        internalNoteInitialRef.current,
      ),
    );
  };

  useEffect(() => {
    if (!isOpen) return;
    setText(order.specialInstructions?.trim() ?? "");
    const inv = order.internalNote?.trim() ?? "";
    internalNoteInitialRef.current = inv;
    setInternalNote(inv);
  }, [isOpen, order]);

  return (
    <Popup
      isOpen={isOpen}
      onClose={onClose}
      title="Edit special instructions"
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
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          placeholder="Door codes, safe drop, timing, fragile handling, building access…"
          className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <InternalNoteFormSection
          value={internalNote}
          onChange={setInternalNote}
          disabled={saving}
        />
      </form>
    </Popup>
  );
};
