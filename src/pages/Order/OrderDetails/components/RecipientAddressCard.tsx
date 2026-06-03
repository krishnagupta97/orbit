import { MapPin } from "lucide-react";
import type { RecipientAddressCardProps } from "../type";
import { DetailRow } from "./DetailRow";
import { EmptyNote } from "./EmptyNote";
import { SectionCard } from "./SectionCard";

export const RecipientAddressCard = ({
  recipientName,
  recipientPhone,
  city,
  addressLines,
  headerAction,
}: RecipientAddressCardProps) => (
  <SectionCard
    icon={<MapPin />}
    title="Recipient & address"
    headerAction={headerAction}
  >
    <div className="divide-y divide-slate-100/0">
      <DetailRow
        label="Name"
        value={
          recipientName?.trim() ? (
            recipientName.trim()
          ) : (
            <EmptyNote>No recipient name</EmptyNote>
          )
        }
      />
      <DetailRow
        label="Phone"
        value={
          recipientPhone?.trim() ? (
            <span className="font-mono">{recipientPhone.trim()}</span>
          ) : (
            <EmptyNote>No phone</EmptyNote>
          )
        }
      />
      <DetailRow
        label="City"
        value={
          city?.trim() ? (
            <span className="capitalize">{city.trim()}</span>
          ) : (
            <EmptyNote>No city</EmptyNote>
          )
        }
      />
      <DetailRow
        label="Address"
        value={
          addressLines.length > 0 ? (
            <div className="space-y-1">
              {addressLines.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          ) : (
            <EmptyNote>No address</EmptyNote>
          )
        }
      />
    </div>
  </SectionCard>
);
