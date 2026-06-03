import type { StatCardProps } from "../types";

export function StatCard({
  icon,
  badge,
  value,
  label,
  sublabel,
  delta,
}: StatCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg transition hover:shadow-xl">
      <div className="relative p-6">
        <div className="mb-4 flex items-start justify-between gap-3">
          {icon}
          {badge}
        </div>
        <div className="flex flex-wrap items-end gap-x-3 gap-y-2">
          <p className="text-4xl font-bold tracking-tight text-gray-900">
            {value}
          </p>
          {delta}
        </div>
        <p className="mt-1 text-sm font-semibold text-gray-800">{label}</p>
        {sublabel ? <p className="text-xs text-gray-500">{sublabel}</p> : null}
      </div>
      <div className="pointer-events-none absolute top-0 right-0 h-24 w-24 rounded-bl-full bg-gradient-to-br from-blue-500 to-indigo-500 opacity-[0.04]" />
    </div>
  );
}
