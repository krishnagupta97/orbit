import { useEffect, useId, useRef, useState } from "react";
import { StickyNote } from "lucide-react";
import { Popup } from "../../../../components/Popup";
import { Button } from "../../../../components/Button";
import type { InternalNoteCardProps, OrderEditRequest } from "../type";
import { EmptyNote } from "./EmptyNote";
import { SectionCard } from "./SectionCard";
import { SectionEditTrigger } from "./SectionEditTrigger";

export const withUpdatedInternalNote = (
  body: OrderEditRequest,
  draft: string,
  initialWhenOpened: string,
): OrderEditRequest => {
  const nextInternalNote = draft.trim();
  const previousInternalNote = initialWhenOpened.trim();

  if (nextInternalNote === previousInternalNote) return body;

  return { ...body, internalNote: nextInternalNote };
};

export const InternalNoteCard = ({
  internalNote,
  saving,
  onSave,
}: InternalNoteCardProps) => {
  const initialWhenOpenedRef = useRef("");
  const formId = useId();

  const [modalOpen, setModalOpen] = useState(false);
  const [draft, setDraft] = useState("");

  const trimmed = internalNote?.trim() ?? "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await onSave({
      internalNote: draft.trim(),
    });
    if (ok) setModalOpen(false);
  };

  useEffect(() => {
    if (!modalOpen) return;
    const v = internalNote?.trim() ?? "";
    initialWhenOpenedRef.current = v;
    setDraft(v);
  }, [modalOpen, internalNote]);

  return (
    <>
      <SectionCard
        icon={<StickyNote />}
        title="Internal note"
        headerAction={
          <SectionEditTrigger label="Edit" onClick={() => setModalOpen(true)} />
        }
      >
        {trimmed ? (
          <p className="text-sm text-slate-900 whitespace-pre-wrap break-words leading-relaxed">
            {trimmed}
          </p>
        ) : (
          <EmptyNote>No internal note</EmptyNote>
        )}
      </SectionCard>

      <Popup
        isOpen={modalOpen}
        onClose={() => !saving && setModalOpen(false)}
        title="Edit internal note"
        size="medium"
        footer={
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setModalOpen(false)}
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
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={5}
            placeholder="Short team-only note for this order…"
            disabled={saving}
            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
          />
        </form>
      </Popup>
    </>
  );
};
