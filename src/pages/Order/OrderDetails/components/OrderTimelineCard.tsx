import { History, Loader2, RefreshCw } from "lucide-react";
import type { OrderTimelineCardProps, OrderTimelineEntry } from "../type";
import { Button } from "../../../../components/Button";
import { EmptyNote } from "./EmptyNote";
import { SectionCard } from "./SectionCard";

const titleCaseWords = (s: string): string =>
  s
    .split(/[\s_]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");

const humanizeEvent = (event: string): string =>
  titleCaseWords(event.replace(/_/g, " "));

const parseTimestampParts = (
  raw: string,
): { dateIso: string; timeHms: string } | null => {
  const trimmed = raw.trim();
  const space = trimmed.indexOf(" ");
  if (space <= 0) return null;
  const datePart = trimmed.slice(0, space).trim();
  const timePart = trimmed.slice(space + 1).trim();
  const segs = datePart.split("/");
  if (segs.length !== 3) return null;
  const d = Number(segs[0]);
  const m = Number(segs[1]);
  const y = Number(segs[2]);
  if (![d, m, y].every((n) => Number.isFinite(n))) return null;
  const pad = (n: number) => String(n).padStart(2, "0");
  const dateIso = `${y}-${pad(m)}-${pad(d)}`;
  return { dateIso, timeHms: timePart };
};

const actorLabel = (entry: OrderTimelineEntry): string | null => {
  const name = entry.actorName?.trim();
  if (name) return name;
  const id = entry.actorId?.trim();
  return id || null;
};

const timelineDescription = (entry: OrderTimelineEntry): string => {
  const d = entry.details?.trim();
  if (d) return d;
  const parts: string[] = [];
  if (entry.actorType?.trim()) parts.push(entry.actorType.trim());
  if (entry.previousState?.trim()) {
    parts.push(`Previous status: ${entry.previousState.trim()}`);
  }
  if (entry.action?.trim() && entry.action !== entry.event) {
    parts.push(entry.action.trim());
  }
  return parts.length > 0 ? parts.join(" · ") : "—";
};

export const OrderTimelineCard = ({
  entries,
  loading,
  error,
  onRetry,
}: OrderTimelineCardProps) => (
  <SectionCard icon={<History />} title="Timeline">
    {loading ? (
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Loader2 className="size-4 shrink-0 animate-spin" aria-hidden />
        Loading timeline…
      </div>
    ) : error ? (
      <div className="rounded-xl border border-red-100 bg-red-50/80 px-4 py-3">
        <p className="text-sm text-red-800">{error}</p>
        {onRetry ? (
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="mt-3 gap-1.5"
            onClick={onRetry}
          >
            <RefreshCw className="size-3.5" aria-hidden />
            Retry
          </Button>
        ) : null}
      </div>
    ) : entries.length === 0 ? (
      <EmptyNote>No timeline events yet.</EmptyNote>
    ) : (
      <ul className="space-y-0" aria-label="Order activity timeline">
        {entries.map((entry, index) => {
          const parsed = parseTimestampParts(entry.timestamp);
          const dateLabel = parsed?.dateIso ?? entry.timestamp;
          const timeLabel = parsed?.timeHms ?? "";
          const isLast = index === entries.length - 1;
          const who = actorLabel(entry);

          return (
            <li
              key={`${entry.epochMillis}-${index}`}
              className="flex gap-3 sm:gap-4"
            >
              <div
                className="w-[5.25rem] shrink-0 pt-0.5 text-right text-xs font-medium tabular-nums text-slate-500 sm:w-[6.25rem]"
                title={entry.timestamp}
              >
                {dateLabel}
              </div>

              <div className="relative flex w-4 shrink-0 flex-col items-center">
                {!isLast ? (
                  <span
                    className="absolute left-1/2 top-2.5 bottom-0 w-px -translate-x-1/2 bg-slate-200"
                    aria-hidden
                  />
                ) : null}
                <span
                  className="relative z-[1] mt-1 size-2.5 shrink-0 rounded-full border-2 border-white bg-slate-900 shadow-sm"
                  aria-hidden
                />
              </div>

              <div
                className={`min-w-0 flex-1 ${isLast ? "pb-0" : "pb-8 sm:pb-10"}`}
              >
                <h3 className="text-sm font-semibold text-slate-900">
                  {humanizeEvent(entry.event)}
                </h3>
                {who ? (
                  <p className="mt-0.5 text-xs text-slate-500">
                    By {who}
                  </p>
                ) : null}
                <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-600">
                  {timelineDescription(entry)}
                </p>
                {timeLabel ? (
                  <p className="mt-1.5 text-xs tabular-nums text-slate-400">
                    {timeLabel}
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    )}
  </SectionCard>
);
