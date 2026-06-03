import {
  Calendar as CalendarIcon,
  Package,
  TrendingUp,
  Wallet,
  XCircle,
} from "lucide-react";
import { formatCurrencyAmount } from "../../../utils/shared";
import type { SummaryCardsProps } from "../types";
import { DeltaBadge } from "./DeltaBadge";
import { StatCard } from "./StatCard";

function CurrencyChip({
  currency,
  tone,
}: {
  currency: string;
  tone: "slate" | "green" | "amber";
}) {
  const styles: Record<typeof tone, string> = {
    slate: "bg-slate-50 text-slate-600",
    green: "bg-green-50 text-green-700",
    amber: "bg-amber-50 text-amber-800",
  };
  return (
    <span
      className={`rounded-lg px-3 py-1 text-xs font-semibold uppercase tracking-wide ${styles[tone]}`}
    >
      {currency}
    </span>
  );
}

function IconTile({
  children,
  gradient,
}: {
  children: React.ReactNode;
  gradient: string;
}) {
  return (
    <div
      className={`rounded-xl bg-gradient-to-br ${gradient} p-3 text-white shadow-lg`}
    >
      {children}
    </div>
  );
}

export function SummaryCards({ metrics, compareEnabled }: SummaryCardsProps) {
  const { totals, currency, currentRange, cancelledOrders } = metrics;
  const currentRangeFromDateParts = currentRange.fromDate
    .split("/")
    .map(Number);
  const currentRangeToDateParts = currentRange.toDate.split("/").map(Number);
  const currentRangeFromDate =
    currentRangeFromDateParts[0] &&
    currentRangeFromDateParts[1] &&
    currentRangeFromDateParts[2]
      ? new Date(
          currentRangeFromDateParts[2],
          currentRangeFromDateParts[1] - 1,
          currentRangeFromDateParts[0],
        )
      : null;
  const currentRangeToDate =
    currentRangeToDateParts[0] &&
    currentRangeToDateParts[1] &&
    currentRangeToDateParts[2]
      ? new Date(
          currentRangeToDateParts[2],
          currentRangeToDateParts[1] - 1,
          currentRangeToDateParts[0],
        )
      : null;
  const currentRangeFromLabel = currentRangeFromDate
    ? `${currentRangeFromDateParts[0]} ${currentRangeFromDate.toLocaleString("en-GB", { month: "long" })} ${currentRangeFromDateParts[2]}`
    : currentRange.fromDate;
  const currentRangeToLabel = currentRangeToDate
    ? `${currentRangeToDateParts[0]} ${currentRangeToDate.toLocaleString("en-GB", { month: "long" })} ${currentRangeToDateParts[2]}`
    : currentRange.toDate;
  const currentRangeLabel =
    currentRange.fromDate === currentRange.toDate
      ? currentRangeFromLabel
      : `${currentRangeFromLabel} – ${currentRangeToLabel}`;

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        icon={
          <IconTile gradient="from-slate-600 to-slate-500">
            <CalendarIcon size={22} strokeWidth={2} />
          </IconTile>
        }
        badge={<CurrencyChip currency={currency} tone="slate" />}
        value={<span className="text-3xl">{currentRangeLabel}</span>}
        label="Reporting period"
        sublabel={`${currentRange.days.toLocaleString("en-AE", { maximumFractionDigits: 0 })} day${currentRange.days === 1 ? "" : "s"} in view`}
      />

      <StatCard
        icon={
          <IconTile gradient="from-blue-600 to-blue-500">
            <Package size={22} strokeWidth={2} />
          </IconTile>
        }
        value={totals.totalOrders.current.toLocaleString("en-AE", {
          maximumFractionDigits: 0,
        })}
        label="Orders"
        sublabel={
          compareEnabled ? (
            `vs ${totals.totalOrders.previous.toLocaleString("en-AE", { maximumFractionDigits: 0 })} previous`
          ) : (
            <span className="inline-flex items-center gap-1">
              <XCircle className="h-3 w-3 text-rose-500" />
              {cancelledOrders.toLocaleString("en-AE", {
                maximumFractionDigits: 0,
              })}{" "}
              cancelled
            </span>
          )
        }
        delta={
          compareEnabled ? (
            <DeltaBadge
              percent={totals.totalOrders.percent}
              absolute={totals.totalOrders.absolute}
            />
          ) : null
        }
      />

      <StatCard
        icon={
          <IconTile gradient="from-green-600 to-emerald-500">
            <Wallet size={22} strokeWidth={2} />
          </IconTile>
        }
        badge={<CurrencyChip currency={currency} tone="green" />}
        value={formatCurrencyAmount(currency, totals.totalRevenue.current)}
        label="Revenue"
        sublabel={
          compareEnabled
            ? `vs ${formatCurrencyAmount(currency, totals.totalRevenue.previous)} previous`
            : "Gross placement value"
        }
        delta={
          compareEnabled ? (
            <DeltaBadge
              percent={totals.totalRevenue.percent}
              absolute={totals.totalRevenue.absolute}
            />
          ) : null
        }
      />

      <StatCard
        icon={
          <IconTile gradient="from-amber-500 to-orange-500">
            <TrendingUp size={22} strokeWidth={2} />
          </IconTile>
        }
        badge={<CurrencyChip currency={currency} tone="amber" />}
        value={formatCurrencyAmount(currency, totals.averageOrderValue.current)}
        label="Avg. order value"
        sublabel={
          compareEnabled
            ? `vs ${formatCurrencyAmount(currency, totals.averageOrderValue.previous)} previous`
            : "Revenue ÷ orders"
        }
        delta={
          compareEnabled ? (
            <DeltaBadge
              percent={totals.averageOrderValue.percent}
              absolute={totals.averageOrderValue.absolute}
            />
          ) : null
        }
      />
    </div>
  );
}
