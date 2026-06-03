import { Globe2 } from "lucide-react";
import type { MetadataCardProps } from "../type";
import { DetailRow } from "./DetailRow";
import { EmptyNote } from "./EmptyNote";
import { SectionCard } from "./SectionCard";

const formatSourceTagDisplay = (
  name: string | null | undefined,
  reason: string | null | undefined,
): string | null => {
  const n = name?.trim() ?? "";
  const r = reason?.trim() ?? "";
  if (n === "") return null;
  if (r === "") return n;
  return `${n} \u00b7 ${r}`;
};

export const MetadataCard = ({
  source,
  customerType,
  sourceTagName,
  sourceTagReason,
  headerAction,
}: MetadataCardProps) => {
  const sourceTagLine = formatSourceTagDisplay(sourceTagName, sourceTagReason);
  return (
    <SectionCard icon={<Globe2 />} title="MetaData" headerAction={headerAction}>
      <div className="divide-y divide-slate-100/0 space-y-3">
        <DetailRow
          label="Source"
          value={
            source?.trim() ? (
              <span className="font-medium text-slate-800 capitalize">
                {source.trim()}
              </span>
            ) : (
              <EmptyNote>No source</EmptyNote>
            )
          }
        />
        <DetailRow
          label="Customer type"
          value={
            customerType?.trim() ? (
              <span className="font-medium text-slate-800">
                {customerType.trim()}
              </span>
            ) : (
              <EmptyNote>Not specified</EmptyNote>
            )
          }
        />
        <DetailRow
          label="Source tag"
          value={
            sourceTagLine ? (
              <span className="font-medium text-slate-800">{sourceTagLine}</span>
            ) : (
              <EmptyNote>None</EmptyNote>
            )
          }
        />
      </div>
    </SectionCard>
  );
};
