import type { MobileCardContainerProps } from "../type";
import { MobileCard } from "./MobileCard";

export const MobileCardContainer = ({ partners }: MobileCardContainerProps) => {
  return (
    <div className="space-y-3">
      {partners.map((partner, i) => (
        <MobileCard key={`${partner.vendorId}-${i}`} partner={partner} />
      ))}
    </div>
  );
};
