import { Breadcrumbs } from "../../../../components/Breadcrumbs";
import type { MissingUserIdStateProps } from "../type";

export const MissingUserIdState = ({
  onHomeClick,
  onLeadsClick,
}: MissingUserIdStateProps) => (
  <div className="h-full px-3 py-5 sm:px-4 sm:py-6 md:px-8 md:py-8">
    <div className="w-full">
      <div className="mb-5 hidden md:mb-6 md:block">
        <Breadcrumbs
          items={[
            { label: "Home", onClick: onHomeClick },
            {
              label: "Leads",
              onClick: onLeadsClick,
            },
            { label: "Cart" },
          ]}
        />
      </div>
      <div className="rounded-2xl border border-amber-200/80 bg-amber-50/90 px-5 py-4 text-sm text-amber-950 shadow-sm ring-1 ring-slate-900/5">
        Missing <span className="font-mono">userId</span> query parameter. Open
        this page from the leads list (each row passes{" "}
        <span className="font-mono">customerId</span> as{" "}
        <span className="font-mono">userId</span>).
      </div>
    </div>
  </div>
);
