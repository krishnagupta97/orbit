import { Minus, TrendingDown, TrendingUp } from "lucide-react";
import type { DeltaBadgeProps } from "../types";

export function DeltaBadge({
  percent,
  absolute = 0,
  inverse = false,
  className = "",
}: DeltaBadgeProps) {
  const isNew = percent === null && absolute > 0;
  const value = percent ?? 0;
  const isZero = !isNew && Math.abs(value) < 0.005 && absolute === 0;
  const isPositive = isNew || value > 0;
  const isNegative = !isNew && value < 0;

  const goodTone = inverse ? isNegative : isPositive;
  const badTone = inverse ? isPositive : isNegative;

  let tone = "bg-gray-100 text-gray-600";
  if (!isZero) {
    if (goodTone) tone = "bg-emerald-50 text-emerald-700";
    else if (badTone) tone = "bg-rose-50 text-rose-700";
  }

  const Icon = isZero ? Minus : isPositive ? TrendingUp : TrendingDown;
  const sign = isPositive ? "+" : "";
  const text = isNew ? "New" : `${sign}${value.toFixed(2)}%`;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${tone} ${className}`.trim()}
    >
      <Icon className="h-3 w-3" strokeWidth={2.5} aria-hidden />
      {text}
    </span>
  );
}
