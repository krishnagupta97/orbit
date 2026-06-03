import { Store } from "lucide-react";
import { useMemo } from "react";
import { CHANNEL_CARD_PALETTE } from "../static";
import type { ChannelsCardProps } from "../types";
import { DeltaBadge } from "./DeltaBadge";

export function ChannelsCard({ items, compareEnabled }: ChannelsCardProps) {
  const sorted = useMemo(
    () => [...items].sort((a, b) => b.current - a.current),
    [items],
  );
  const total = sorted.reduce((s, it) => s + it.current, 0);

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg">
      <div className="border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white px-6 py-4">
        <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
          <Store className="h-5 w-5 text-blue-600" strokeWidth={2} />
          Channels
        </h2>
        <p className="mt-1 text-sm text-gray-600">Where orders were captured</p>
      </div>
      <div className="p-6">
        {sorted.length === 0 ? (
          <p className="text-sm text-gray-500">No channel data.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {sorted.map((item, i) => {
              const colors =
                CHANNEL_CARD_PALETTE[i % CHANNEL_CARD_PALETTE.length];
              const pct = total > 0 ? (item.current / total) * 100 : 0;
              return (
                <div
                  key={item.key}
                  className="rounded-xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block rounded-lg px-2 py-1 text-xs font-semibold ${colors.bg} ${colors.text}`}
                    >
                      {item.key}
                    </span>
                    {compareEnabled ? (
                      <DeltaBadge
                        percent={item.percent}
                        absolute={item.absolute}
                      />
                    ) : null}
                  </div>
                  <p className="mt-2 text-2xl font-bold text-gray-900">
                    {item.current.toLocaleString("en-AE", {
                      maximumFractionDigits: 0,
                    })}
                  </p>
                  <p className="text-xs text-gray-500">
                    {pct.toFixed(0)}% of channel orders
                    {compareEnabled
                      ? ` • vs ${item.previous.toLocaleString("en-AE", { maximumFractionDigits: 0 })} prev`
                      : ""}
                  </p>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${colors.gradient}`}
                      style={{ width: `${Math.min(pct, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
