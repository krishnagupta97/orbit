import type { SectionCardProps } from "../type";

export const SectionCard = ({
  icon,
  title,
  headerAction,
  children,
}: SectionCardProps) => (
  <section className="rounded-2xl border border-gray-100 bg-white shadow-sm shadow-slate-200/40 overflow-hidden">
    <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-gray-100/90 bg-gradient-to-r from-slate-50/90 to-white">
      <div className="flex items-center gap-2.5 min-w-0">
        {icon ? (
          <span className="text-slate-500 shrink-0 [&>svg]:size-[1.125rem]">
            {icon}
          </span>
        ) : null}
        <h2 className="text-sm font-semibold text-slate-900 tracking-tight truncate">
          {title}
        </h2>
      </div>
      {headerAction ? (
        <div className="shrink-0 flex items-center">{headerAction}</div>
      ) : null}
    </div>
    <div className="p-5">{children}</div>
  </section>
);
