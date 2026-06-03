import { Building2 } from "lucide-react";
import type { VendorCardProps } from "../type";
import { DetailRow } from "./DetailRow";
import { EmptyNote } from "./EmptyNote";
import { SectionCard } from "./SectionCard";

export const VendorCard = ({ vendorName, vendorId }: VendorCardProps) => (
  <SectionCard icon={<Building2 />} title="Vendor">
    <DetailRow
      label="Name"
      value={
        vendorName?.trim() ? (
          vendorName.trim()
        ) : (
          <EmptyNote>No vendor name</EmptyNote>
        )
      }
    />
    <DetailRow
      label="Vendor ID"
      value={
        vendorId?.trim() ? (
          <span className="font-mono text-xs">{vendorId.trim()}</span>
        ) : (
          <EmptyNote>No vendor ID</EmptyNote>
        )
      }
    />
  </SectionCard>
);
