import { CreditCard } from "lucide-react";
import type { PaymentMixCardProps, PaymentMixRow } from "../types";
import { DeltaBadge } from "./DeltaBadge";

function formatPaymentKey(key: "cod" | "online"): string {
  return key === "cod" ? "Cash on delivery" : "Online";
}

export function PaymentMixCard({
  cod,
  online,
  compareEnabled,
}: PaymentMixCardProps) {
  const payTotal = cod.current + online.current;
  const rows: PaymentMixRow[] = [
    {
      key: "online",
      metric: online,
      bg: "bg-emerald-100",
      text: "text-emerald-800",
      bar: "from-emerald-500 to-teal-500",
    },
    {
      key: "cod",
      metric: cod,
      bg: "bg-amber-100",
      text: "text-amber-800",
      bar: "from-amber-500 to-orange-500",
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg">
      <div className="border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white px-6 py-4">
        <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
          <CreditCard className="h-5 w-5 text-blue-600" strokeWidth={2} />
          Payment mix
        </h2>
        <p className="mt-1 text-sm text-gray-600">
          Online vs cash on delivery
        </p>
      </div>
      <div className="p-6">
        {payTotal > 0 ? (
          <>
            <div className="mb-6 flex h-3 overflow-hidden rounded-full bg-gray-100">
              <div
                className="bg-gradient-to-r from-emerald-500 to-teal-500"
                style={{ width: `${(online.current / payTotal) * 100}%` }}
              />
              <div
                className="bg-gradient-to-r from-amber-400 to-orange-500"
                style={{ width: `${(cod.current / payTotal) * 100}%` }}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {rows.map((row) => {
                const paymentCount = row.metric.current;
                const paymentPercentage =
                  payTotal > 0
                    ? Math.round((paymentCount / payTotal) * 100)
                    : 0;

                return (
                  <div
                    key={row.key}
                    className="rounded-xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-block rounded-lg px-2 py-1 text-xs font-semibold ${row.bg} ${row.text}`}
                      >
                        {formatPaymentKey(row.key)}
                      </span>
                      {compareEnabled ? (
                        <DeltaBadge
                          percent={row.metric.percent}
                          absolute={row.metric.absolute}
                        />
                      ) : null}
                    </div>
                    <p className="mt-2 text-2xl font-bold tabular-nums text-gray-900">
                      {paymentCount.toLocaleString("en-AE", {
                        maximumFractionDigits: 0,
                      })}
                    </p>
                    <p className="text-xs text-gray-500">
                      {paymentPercentage}% of orders
                      {compareEnabled
                        ? ` • vs ${row.metric.previous.toLocaleString("en-AE", { maximumFractionDigits: 0 })} prev`
                        : ""}
                    </p>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${row.bar}`}
                        style={{ width: `${paymentPercentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <p className="text-sm text-gray-500">No payment data for this period.</p>
        )}
      </div>
    </div>
  );
}
