/**
 * Skeleton for Order Details (hero + two-column layout)
 */
export const OrderDetailsSkeleton = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50/80 to-slate-100/40 pb-12">
      <div className="p-5 sm:p-6 mx-auto">
        <div className="mb-6 flex gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-4 bg-slate-200 rounded animate-pulse"
              style={{ width: i === 4 ? 120 : 64 }}
            />
          ))}
        </div>

        <div className="mb-8 animate-pulse overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md px-6 py-7 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:justify-between">
            <div>
              <div className="mb-2 h-3 w-12 bg-slate-200 rounded" />
              <div className="mb-4 h-10 w-48 max-w-full bg-slate-200 rounded sm:h-12" />
              <div className="h-4 w-64 max-w-full bg-slate-200 rounded" />
            </div>
            <div className="flex gap-8">
              <div>
                <div className="mb-2 h-3 w-24 bg-slate-200 rounded" />
                <div className="h-8 w-28 rounded-full bg-slate-200" />
              </div>
              <div>
                <div className="mb-2 h-3 w-20 bg-slate-200 rounded" />
                <div className="h-8 w-28 rounded-full bg-slate-200" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
          <div className="xl:col-span-2 space-y-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden animate-pulse"
              >
                <div className="h-12 bg-slate-100 border-b border-slate-100" />
                <div className="p-5 space-y-3">
                  {Array.from({ length: 4 }).map((_, j) => (
                    <div key={j} className="flex gap-4 py-2">
                      <div className="h-4 w-28 bg-slate-200 rounded shrink-0" />
                      <div className="h-4 flex-1 bg-slate-200 rounded" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-slate-100 bg-white shadow-sm p-5 animate-pulse">
              <div className="h-5 w-40 bg-slate-200 rounded mb-4" />
              <div className="flex gap-4">
                <div className="size-24 bg-slate-200 rounded-lg shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-5 w-3/4 bg-slate-200 rounded" />
                  <div className="h-4 w-1/2 bg-slate-200 rounded" />
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden animate-pulse">
              <div className="h-12 bg-slate-100 border-b border-slate-100" />
              <div className="p-5 space-y-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <div key={j} className="flex justify-between gap-4">
                    <div className="h-4 w-20 bg-slate-200 rounded" />
                    <div className="h-4 w-24 bg-slate-200 rounded" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
