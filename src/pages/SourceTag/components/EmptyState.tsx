import { Inbox } from "lucide-react";

export const EmptyState = () => {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-gray-100">
          <Inbox className="size-8 text-gray-400" aria-hidden />
        </div>
        <p className="text-base font-medium text-gray-500">No data available</p>
        <p className="mt-1 text-sm text-gray-400">
          Try adjusting your filters or search criteria
        </p>
      </div>
    </div>
  );
};
