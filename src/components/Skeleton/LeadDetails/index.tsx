export const LeadDetailsSkeleton = () => (
  <div className="space-y-4">
    <header className="border-b border-slate-200/90 pb-5">
      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div>
          <div className="h-7 w-40 animate-pulse rounded bg-slate-200" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="h-4 w-12 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-20 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />
        </div>
      </div>
    </header>

    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,450px)] lg:items-start lg:gap-6">
      <div className="min-w-0 flex flex-col gap-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <section
            key={index}
            className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-none ring-1 ring-slate-900/5"
          >
            <div className="border-b border-slate-100 bg-white px-4 py-3">
              <div className="h-4 w-40 animate-pulse rounded bg-slate-200" />
            </div>
            <div className="grid gap-3 bg-white px-4 py-3 sm:grid-cols-2">
              <div className="h-10 w-full animate-pulse rounded bg-slate-200" />
              <div className="h-10 w-full animate-pulse rounded bg-slate-200" />
              <div className="h-10 w-full animate-pulse rounded bg-slate-200" />
              <div className="h-10 w-full animate-pulse rounded bg-slate-200" />
            </div>
          </section>
        ))}
      </div>

      <aside className="min-w-0 flex flex-col gap-4 lg:sticky lg:top-4 lg:self-start">
        <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-none ring-1 ring-slate-900/5">
          <div className="border-b border-slate-100 bg-white px-4 py-3">
            <div className="h-4 w-44 animate-pulse rounded bg-slate-200" />
          </div>
          <div className="space-y-3 bg-white px-4 py-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex justify-between gap-4">
                <div className="h-4 w-20 animate-pulse rounded bg-slate-200" />
                <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
              </div>
            ))}
          </div>
        </section>
        <div className="h-10 w-full animate-pulse rounded-xl bg-slate-200" />
        <div className="h-10 w-full animate-pulse rounded-xl bg-slate-200" />
        <div className="h-10 w-full animate-pulse rounded-xl bg-slate-200" />
      </aside>
    </div>
  </div>
);
