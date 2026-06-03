import { ListCard } from "../../../../components/ListCard";
import type { MobileCardProps } from "../type";

export const MobileCard = ({ partner }: MobileCardProps) => {
  return (
    <ListCard>
      <div className="space-y-4">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
            Name
          </p>
          <p className="mt-1 text-base font-semibold text-gray-900">
            {partner.name?.trim() || (
              <span className="text-gray-400 italic">N/A</span>
            )}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Vendor ID
            </p>
            <p className="mt-1 break-all font-mono text-sm font-semibold text-gray-900">
              {partner.vendorId?.trim() || (
                <span className="font-sans font-normal italic text-gray-400">
                  N/A
                </span>
              )}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Country
            </p>
            <p className="mt-1 text-sm font-medium text-gray-700">
              {partner.country?.trim() || (
                <span className="text-gray-400 italic">N/A</span>
              )}
            </p>
          </div>
        </div>
      </div>
    </ListCard>
  );
};
