import { FileText } from "lucide-react";
import type { SpecialInstructionsCardProps } from "../type";
import { EmptyNote } from "./EmptyNote";
import { SectionCard } from "./SectionCard";

export const SpecialInstructionsCard = ({
  text,
  headerAction,
}: SpecialInstructionsCardProps) => {
  const trimmed = text.trim();
  return (
    <SectionCard
      icon={<FileText />}
      title="Special instructions"
      headerAction={headerAction}
    >
      {trimmed ? (
        <p className="text-sm text-slate-900 whitespace-pre-wrap break-words leading-relaxed">
          {trimmed}
        </p>
      ) : (
        <EmptyNote>No special instructions</EmptyNote>
      )}
    </SectionCard>
  );
};
