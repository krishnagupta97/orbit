import type { DetailRowProps } from "../type";

export const DetailRow = ({ label, value }: DetailRowProps) => (
  <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,11rem)_1fr] gap-1 sm:gap-4 py-2.5 border-b border-slate-100/80 last:border-0">
    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide pt-0.5">
      {label}
    </span>
    <div className="text-sm text-slate-900 font-medium leading-relaxed min-w-0 break-words">
      {value}
    </div>
  </div>
);
