import { Truck } from "lucide-react";
import type { DriverDetailsCardProps } from "../type";
import { DetailRow } from "./DetailRow";
import { SectionCard } from "./SectionCard";

export const DriverDetailsCard = ({ name, phone }: DriverDetailsCardProps) => (
  <SectionCard icon={<Truck />} title="Driver details">
    <div className="divide-y divide-slate-100/0 space-y-3">
      <DetailRow
        label="Name"
        value={
          (name ?? "") ? (
            <span className="font-medium text-slate-800">{name ?? ""}</span>
          ) : (
            <span className="text-slate-500">-</span>
          )
        }
      />
      <DetailRow
        label="Phone"
        value={
          (phone ?? "") ? (
            <span className="font-mono text-sm tabular-nums text-slate-800">
              {phone ?? ""}
            </span>
          ) : (
            <span className="text-slate-500">-</span>
          )
        }
      />
    </div>
  </SectionCard>
);
