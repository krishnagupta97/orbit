import { AlertCircle } from "lucide-react";
import { Breadcrumbs } from "../../../../components/Breadcrumbs";

export const OrderDetailsErrorState = ({
  error,
  onHomeClick,
  onOrdersClick,
}: {
  error?: string | null;
  onHomeClick: () => void;
  onOrdersClick: () => void;
}) => {
  return (
    <div className="min-h-screen p-4 sm:p-8">
      <div className="mb-6 hidden md:block">
        <Breadcrumbs
          items={[
            { label: "Home", onClick: onHomeClick },
            { label: "Orders", onClick: onOrdersClick },
            { label: "Order Details" },
          ]}
        />
      </div>
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <div className="flex items-center gap-3">
          <AlertCircle className="text-red-600 shrink-0" size={24} />
          <div>
            <h3 className="text-lg font-semibold text-red-900">
              Error Loading Order
            </h3>
            <p className="text-red-700 mt-1">{error || "Order not found"}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
