export const SelectedOrderCountBadge = ({
  count,
}: {
  count: number;
}) => {
  if (count < 1) return null;

  return (
    <div className="hidden min-w-0 shrink-0 items-center justify-end lg:flex">
      <div
        className="min-w-0 max-w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm shadow-sm"
        aria-live="polite"
      >
        <span className="font-semibold text-slate-800">
          {count} order{count === 1 ? "" : "s"} selected
        </span>
      </div>
    </div>
  );
};
