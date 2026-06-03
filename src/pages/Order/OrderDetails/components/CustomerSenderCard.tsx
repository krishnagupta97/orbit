import { EyeOff, Mail, User } from "lucide-react";
import type { CustomerSenderCardProps } from "../type";
import { DetailRow } from "./DetailRow";
import { EmptyNote } from "./EmptyNote";
import { SectionCard } from "./SectionCard";

export const CustomerSenderCard = ({
  senderName,
  senderDialCode,
  senderPhone,
  senderEmail,
  senderIsHidden,
  headerAction,
}: CustomerSenderCardProps) => (
  <SectionCard icon={<User />} title="Sender" headerAction={headerAction}>
    <div className="divide-y divide-slate-100/0">
      {senderIsHidden === true ? (
        <div className="mb-3 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
          <EyeOff className="size-4 text-slate-500 shrink-0" aria-hidden />
          <span className="font-medium">Hide my details</span>
          <span className="text-slate-500">
            — sender asked not to show their information on the order.
          </span>
        </div>
      ) : null}
      <DetailRow
        label="Sender name"
        value={
          senderName?.trim() ? (
            senderName.trim()
          ) : (
            <EmptyNote>No sender name</EmptyNote>
          )
        }
      />
      <DetailRow
        label="Sender phone"
        value={
          senderPhone?.trim() ? (
            <span className="font-mono">
              {senderDialCode?.trim()
                ? `${senderDialCode.trim()} ${senderPhone.trim()}`
                : senderPhone.trim()}
            </span>
          ) : (
            <EmptyNote>No sender phone</EmptyNote>
          )
        }
      />
      <DetailRow
        label="Sender email"
        value={
          senderEmail?.trim() ? (
            <span className="flex items-center gap-2 flex-wrap">
              <Mail className="size-4 text-slate-400 shrink-0" />
              {senderEmail.trim()}
            </span>
          ) : (
            <EmptyNote>No sender email</EmptyNote>
          )
        }
      />
    </div>
  </SectionCard>
);
