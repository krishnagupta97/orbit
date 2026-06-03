import { Gift } from "lucide-react";
import type { GiftCardProps } from "../type";
import { EmptyNote } from "./EmptyNote";
import { SectionCard } from "./SectionCard";

export const GiftCard = ({ messageCardInfo, headerAction }: GiftCardProps) => {
  const text = messageCardInfo?.message?.trim() ?? "";
  const hasAny = Boolean(text);

  return (
    <SectionCard
      icon={<Gift />}
      title="Message Card"
      headerAction={headerAction}
    >
      {hasAny ? (
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
            Message
          </p>
          <p className="text-sm font-medium text-slate-900 whitespace-pre-wrap leading-relaxed">
            {text}
          </p>
        </div>
      ) : (
        <EmptyNote>No message</EmptyNote>
      )}
    </SectionCard>
  );
};
