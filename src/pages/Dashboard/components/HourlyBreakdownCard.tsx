import { Clock } from "lucide-react";
import { formatCurrencyAmount } from "../../../utils/shared";
import type { HourlyBreakdownCardProps } from "../types";
import { DeltaBadge } from "./DeltaBadge";

export function HourlyBreakdownCard({
  rows,
  currency,
  compareEnabled,
}: HourlyBreakdownCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg">
      <div className="border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white px-6 py-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-900">
              <Clock className="h-6 w-6 text-blue-600" strokeWidth={2} />
              Hourly breakdown
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Orders, payment split, revenue and ATV by time window
            </p>
          </div>
          <span className="rounded-lg bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-700">
            {rows.length.toLocaleString("en-AE", {
              maximumFractionDigits: 0,
            })}{" "}
            windows
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {rows.map((row) => {
            const metrics = row.metrics;
            const mobileMetrics = [
              {
                key: "orders",
                label: "Orders",
                metric: metrics.orders,
                value: metrics.orders.current.toLocaleString("en-AE", {
                  maximumFractionDigits: 0,
                }),
                previousValue: metrics.orders.previous.toLocaleString("en-AE", {
                  maximumFractionDigits: 0,
                }),
                emphasize: false,
              },
              {
                key: "online",
                label: "Online",
                metric: metrics.online,
                value: metrics.online.current.toLocaleString("en-AE", {
                  maximumFractionDigits: 0,
                }),
                previousValue: metrics.online.previous.toLocaleString("en-AE", {
                  maximumFractionDigits: 0,
                }),
                emphasize: false,
              },
              {
                key: "cod",
                label: "COD",
                metric: metrics.cod,
                value: metrics.cod.current.toLocaleString("en-AE", {
                  maximumFractionDigits: 0,
                }),
                previousValue: metrics.cod.previous.toLocaleString("en-AE", {
                  maximumFractionDigits: 0,
                }),
                emphasize: false,
              },
              {
                key: "revenue",
                label: "Revenue",
                metric: metrics.revenue,
                value: formatCurrencyAmount(currency, metrics.revenue.current),
                previousValue: formatCurrencyAmount(
                  currency,
                  metrics.revenue.previous,
                ),
                emphasize: false,
              },
              {
                key: "atv",
                label: "ATV",
                metric: metrics.atv,
                value: formatCurrencyAmount(currency, metrics.atv.current),
                previousValue: formatCurrencyAmount(
                  currency,
                  metrics.atv.previous,
                ),
                emphasize: true,
              },
            ];

            return (
              <div
                key={`mobile-${row.hour}`}
                className="rounded-xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block max-w-full rounded-lg bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-800">
                    {row.label}
                  </span>
                  {compareEnabled ? (
                    <DeltaBadge
                      percent={metrics.orders.percent}
                      absolute={metrics.orders.absolute}
                    />
                  ) : null}
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                  {mobileMetrics.map((metricRow) => (
                    <div
                      key={metricRow.key}
                      className={metricRow.key === "atv" ? "col-span-2" : ""}
                    >
                      <dt className="text-xs text-gray-500">
                        {metricRow.label}
                      </dt>
                      <dd
                        className={`mt-0.5 tabular-nums text-gray-900 ${metricRow.emphasize ? "text-lg font-semibold" : "text-lg font-bold"}`}
                      >
                        {metricRow.value}
                      </dd>
                      {compareEnabled ? (
                        <div className="mt-1 flex items-center gap-1.5 text-[11px] leading-none text-gray-400">
                          <span>vs {metricRow.previousValue}</span>
                          <DeltaBadge
                            percent={metricRow.metric.percent}
                            absolute={metricRow.metric.absolute}
                            className="px-1.5 py-0 text-[10px]"
                          />
                        </div>
                      ) : null}
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
        </div>

        <div className="hidden overflow-x-auto rounded-xl border border-gray-200 shadow-sm md:block">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-4 py-3 font-semibold text-gray-800">
                  Window
                </th>
                <th className="px-4 py-3 text-right font-semibold text-gray-800">
                  Orders
                </th>
                <th className="px-4 py-3 text-right font-semibold text-gray-800">
                  Online
                </th>
                <th className="px-4 py-3 text-right font-semibold text-gray-800">
                  COD
                </th>
                <th className="px-4 py-3 text-right font-semibold text-gray-800">
                  Revenue
                </th>
                <th className="px-4 py-3 text-right font-semibold text-gray-800">
                  ATV
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const metrics = row.metrics;
                const desktopMetrics = [
                  {
                    key: "orders",
                    metric: metrics.orders,
                    value: metrics.orders.current.toLocaleString("en-AE", {
                      maximumFractionDigits: 0,
                    }),
                    previousValue: metrics.orders.previous.toLocaleString(
                      "en-AE",
                      { maximumFractionDigits: 0 },
                    ),
                  },
                  {
                    key: "online",
                    metric: metrics.online,
                    value: metrics.online.current.toLocaleString("en-AE", {
                      maximumFractionDigits: 0,
                    }),
                    previousValue: metrics.online.previous.toLocaleString(
                      "en-AE",
                      { maximumFractionDigits: 0 },
                    ),
                  },
                  {
                    key: "cod",
                    metric: metrics.cod,
                    value: metrics.cod.current.toLocaleString("en-AE", {
                      maximumFractionDigits: 0,
                    }),
                    previousValue: metrics.cod.previous.toLocaleString(
                      "en-AE",
                      {
                        maximumFractionDigits: 0,
                      },
                    ),
                  },
                  {
                    key: "revenue",
                    metric: metrics.revenue,
                    value: formatCurrencyAmount(
                      currency,
                      metrics.revenue.current,
                    ),
                    previousValue: formatCurrencyAmount(
                      currency,
                      metrics.revenue.previous,
                    ),
                  },
                  {
                    key: "atv",
                    metric: metrics.atv,
                    value: formatCurrencyAmount(currency, metrics.atv.current),
                    previousValue: formatCurrencyAmount(
                      currency,
                      metrics.atv.previous,
                    ),
                  },
                ];

                return (
                  <tr
                    key={row.hour}
                    className="group border-b border-gray-100 transition hover:bg-gray-50/90 last:border-0"
                  >
                    <td className="px-4 py-3 align-top font-medium text-gray-900">
                      {row.label}
                    </td>
                    {desktopMetrics.map((metricRow) => (
                      <td
                        key={metricRow.key}
                        className="px-4 py-3 align-top text-right"
                      >
                        <div className="flex flex-col items-end gap-0.5">
                          <div className="flex items-center justify-end gap-2">
                            <span className="tabular-nums text-gray-800">
                              {metricRow.value}
                            </span>
                            {compareEnabled ? (
                              <DeltaBadge
                                percent={metricRow.metric.percent}
                                absolute={metricRow.metric.absolute}
                                className="px-1.5 py-0 text-[10px]"
                              />
                            ) : null}
                          </div>
                          {compareEnabled ? (
                            <span className="invisible text-[11px] leading-none text-gray-400 group-hover:visible">
                              vs {metricRow.previousValue}
                            </span>
                          ) : null}
                        </div>
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
