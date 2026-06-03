import { Truck } from "lucide-react";
import type { DeliveryShippingCardProps } from "../type";
import { DetailRow } from "./DetailRow";
import { EmptyNote } from "./EmptyNote";
import { SectionCard } from "./SectionCard";

export const DeliveryShippingCard = ({
  deliveryDate,
  timeSlotDisplay,
  shippingMethod,
  shippingCostFormatted,
  headerAction,
}: DeliveryShippingCardProps) => {
  const row = (value: string | null | undefined, emptyLabel: string) =>
    value?.trim() ? value.trim() : <EmptyNote>{emptyLabel}</EmptyNote>;

  const cost =
    shippingCostFormatted.trim() && shippingCostFormatted !== "—" ? (
      shippingCostFormatted
    ) : (
      <EmptyNote>No shipping cost</EmptyNote>
    );

  return (
    <SectionCard
      icon={<Truck />}
      title="Delivery & shipping"
      headerAction={headerAction}
    >
      <div className="divide-y divide-slate-100/0">
        <DetailRow
          label="Delivery date"
          value={row(deliveryDate, "No delivery date")}
        />
        <DetailRow
          label="Time slot"
          value={row(timeSlotDisplay, "No time slot")}
        />
        <DetailRow
          label="Shipping method"
          value={row(shippingMethod, "No shipping method")}
        />
        <DetailRow label="Shipping cost" value={cost} />
      </div>
    </SectionCard>
  );
};
