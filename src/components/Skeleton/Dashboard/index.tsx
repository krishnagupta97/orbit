export const DashboardSkeleton = () => {
  return (
    <div className="min-h-full animate-pulse bg-gradient-to-br from-gray-50 via-white to-gray-50 p-6 lg:p-8">
      <div className="mx-auto w-full max-w-none space-y-6">
        <div className="mb-2 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="h-12 w-72 rounded-xl bg-gray-200" />
            <div className="flex flex-wrap items-center gap-3">
              <div className="h-11 w-44 rounded-full bg-gray-100" />
              <div className="h-11 w-44 rounded-full bg-gray-100" />
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="h-6 w-full max-w-xl rounded-lg bg-gray-100" />
            <div className="flex flex-wrap items-center gap-3">
              <div className="h-11 w-28 rounded-full bg-gray-100" />
              <div className="h-11 w-36 rounded-full bg-gray-100" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-40 rounded-2xl bg-gray-100" />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="h-64 rounded-2xl bg-gray-100" />
          <div className="h-64 rounded-2xl bg-gray-100" />
        </div>
        <div className="h-64 rounded-2xl bg-gray-100" />
      </div>
    </div>
  );
};
