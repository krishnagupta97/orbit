import { useEffect, useId, useRef, useState } from "react";
import { Popup } from "../../../../components/Popup";
import { Button } from "../../../../components/Button";
import {
  DEFAULT_DIAL_CODE,
  DialCodeCreatable,
  normalizeDialCode,
} from "../../../Leads/LeadDetails/components/DialCodeCreatable";
import type { EditSenderModalProps, OrderEditRequest } from "../type";
import { withUpdatedInternalNote } from "./InternalNoteCard";
import { InternalNoteFormSection } from "./InternalNoteFormSection";

export const EditSenderModal = ({
  isOpen,
  onClose,
  order,
  saving,
  onSave,
}: EditSenderModalProps) => {
  const internalNoteInitialRef = useRef("");
  const formId = useId();

  const [name, setName] = useState("");
  const [dialCode, setDialCode] = useState(DEFAULT_DIAL_CODE);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [internalNote, setInternalNote] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const sender: OrderEditRequest["sender"] = {};
    if (name.trim()) sender.name = name.trim();
    if (phone.trim()) {
      sender.phone = phone.trim();
      sender.dialCode = normalizeDialCode(dialCode.trim()) || DEFAULT_DIAL_CODE;
    }
    if (email.trim()) sender.email = email.trim();
    if (!sender.name && !sender.phone && !sender.email) return;
    await onSave(
      withUpdatedInternalNote(
        { sender },
        internalNote,
        internalNoteInitialRef.current,
      ),
    );
  };

  useEffect(() => {
    if (!isOpen) return;
    setName(order.senderInfo?.name?.trim() ?? "");
    const rawDial = order.senderInfo?.dialCode?.trim();
    setDialCode(normalizeDialCode(rawDial ?? "") || DEFAULT_DIAL_CODE);
    setPhone(order.senderInfo?.phone?.trim() ?? "");
    setEmail(order.senderInfo?.email?.trim() ?? "");
    const inv = order.internalNote?.trim() ?? "";
    internalNoteInitialRef.current = inv;
    setInternalNote(inv);
  }, [isOpen, order]);

  const canSubmit = Boolean(name.trim() || phone.trim() || email.trim());

  return (
    <Popup
      isOpen={isOpen}
      onClose={onClose}
      title="Edit sender"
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
            disabled={saving || !canSubmit}
          >
            {saving ? "Saving…" : "Save"}
          </Button>
        </div>
      }
    >
      <form id={formId} onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Sender Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Sender full name"
            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Sender Phone
          </label>
          <div className="flex min-w-0 gap-2">
            <DialCodeCreatable
              id={`${formId}-sender-dial`}
              value={dialCode}
              onChange={setDialCode}
              disabled={saving}
            />
            <input
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone number"
              disabled={saving}
              className="min-w-0 flex-1 rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Sender Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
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
