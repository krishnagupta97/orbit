import { ArrowLeft, CircleCheckBig, ShoppingBag } from "lucide-react";
import { Breadcrumbs } from "../../../../components/Breadcrumbs";
import type { LeadAlreadyConvertedStateProps } from "../type";

export const LeadAlreadyConvertedState = ({
  cartId,
  userId,
  onHomeClick,
  onLeadsClick,
}: LeadAlreadyConvertedStateProps) => (
  <div className="flex h-full min-h-[calc(100vh-2rem)] flex-col px-3 py-5 sm:px-4 sm:py-6 md:px-8 md:py-8">
    <div className="flex min-h-0 w-full flex-1 flex-col">
      <div className="mb-5 hidden md:mb-6 md:block">
        <Breadcrumbs
          items={[
            { label: "Home", onClick: onHomeClick },
            {
              label: "Leads",
              onClick: onLeadsClick,
            },
            { label: `Cart #${cartId ?? "—"}` },
          ]}
        />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center rounded-3xl border border-emerald-200 bg-gradient-to-br from-white via-emerald-50/70 to-sky-50 px-6 py-12 text-center shadow-sm ring-1 ring-emerald-900/5">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 ring-8 ring-emerald-50">
          <CircleCheckBig className="size-9" strokeWidth={2.25} />
        </div>
        <h1 className="mt-6 text-2xl font-bold text-slate-950">
          This lead has already been converted
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          The customer has already placed an order or the active cart is no
          longer available, so there is no lead cart left to edit.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onLeadsClick}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <ArrowLeft className="size-4" />
            Back to leads
          </button>
          <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700">
            <ShoppingBag className="size-4 text-emerald-600" />
            User ID: {userId}
          </span>
        </div>
      </div>
    </div>
  </div>
);
