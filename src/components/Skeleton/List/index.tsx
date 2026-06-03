import { ResponsiveList } from "../../ResponsiveList";

/**
 * Skeleton Component for List
 * Shows loading skeleton while data is being fetched
 */
export const ListSkeleton = () => {
  const skeletonRows = 10; // Number of skeleton rows to show
  const skeletonCards = 6;

  const desktop = (
    <>
      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-6 py-4">
                  <div className="h-6 animate-pulse rounded bg-gray-200" />
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {Array.from({ length: skeletonRows }).map((_, rowIndex) => (
                <tr key={rowIndex} className="group">
                  <td className="px-6 py-4">
                    <div className="h-6 animate-pulse rounded bg-gray-200" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Skeleton */}
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="h-4 w-8 bg-gray-200 rounded animate-pulse" />
          <div className="h-8 w-16 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 w-12 bg-gray-200 rounded animate-pulse" />
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-200 rounded animate-pulse" />
          <div className="w-8 h-8 bg-gray-200 rounded animate-pulse" />
          <div className="w-8 h-8 bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
    </>
  );

  const mobile = (
    <div className="space-y-3">
      <div className="rounded-xl border border-gray-200 bg-white px-3 py-3 shadow-sm ring-1 ring-gray-950/5">
        <div className="h-4 w-48 max-w-full animate-pulse rounded bg-gray-200" />
      </div>
      {Array.from({ length: skeletonCards }).map((_, i) => (
        <div
          key={i}
          className="space-y-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm ring-1 ring-gray-950/5"
        >
          <div className="flex justify-between gap-3">
            <div className="h-6 w-28 animate-pulse rounded bg-gray-200" />
            <div className="h-7 w-16 shrink-0 animate-pulse rounded-lg bg-gray-200" />
          </div>
          <div className="h-3 w-20 animate-pulse rounded bg-gray-200" />
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="h-10 animate-pulse rounded bg-gray-200" />
            <div className="h-10 animate-pulse rounded bg-gray-200" />
          </div>
          <div className="flex justify-between pt-2">
            <div className="h-7 w-24 animate-pulse rounded bg-gray-200" />
            <div className="h-5 w-16 animate-pulse rounded bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="w-full">
      <ResponsiveList mobile={mobile} desktop={desktop} />
    </div>
  );
};
