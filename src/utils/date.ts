/**
 * Convert display/API delivery dates to yyyy-MM-dd for admin order edit.
 * Slash form is interpreted as DD/MM/YYYY (e.g. QA listings).
 */
export const deliveryDateToIsoDate = (raw: string | undefined): string => {
  if (!raw?.trim()) return "";
  const t = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(t)) return t;
  const m = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) {
    const dd = m[1].padStart(2, "0");
    const mm = m[2].padStart(2, "0");
    const yyyy = m[3];
    return `${yyyy}-${mm}-${dd}`;
  }
  return "";
};

// Admin available-slots query uses DD-MM-YYYY (e.g. 10-04-2026).
export const isoDateToDdMmYyyy = (iso: string): string => {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return "";
  return `${m[3]}-${m[2]}-${m[1]}`;
};

// yyyy-MM-dd → local midnight epoch ms (for calendar value).
export const isoDateToLocalDayMs = (iso: string): number | null => {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

// yyyy-MM-dd → local end-of-day epoch ms (matches range picker `to`).
export const isoDateToLocalEndOfDayMs = (iso: string): number | null => {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  d.setHours(23, 59, 59, 999);
  return d.getTime();
};

// Local calendar day from epoch ms → yyyy-MM-dd.
export const localDayMsToIso = (ms: number): string => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

// URL/query `dateFrom` & `dateTo` (yyyy-MM-dd) → calendar `DateRange`, or null.
export const isoDateRangeParamsToCalendarRange = (
  dateFrom: string | null,
  dateTo: string | null,
): { from: number; to: number } | null => {
  const a = dateFrom?.trim() ?? "";
  const b = dateTo?.trim() ?? "";
  if (!a || !b) return null;
  const from = isoDateToLocalDayMs(a);
  const to = isoDateToLocalEndOfDayMs(b);
  if (from == null || to == null || from > to) return null;
  return { from, to };
};

// Local day (epoch ms) → `dd/MM/yyyy` (matches order export / listing APIs).
export const localDayMsToDdMmYyyy = (ms: number): string => {
  const d = new Date(ms);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
};

// Inclusive list of local midnight epoch ms, one per calendar day from `start` through `end` (inclusive).
export const eachLocalDayMsInRange = (
  startDayMs: number,
  endDayMs: number,
): number[] => {
  const start = new Date(startDayMs);
  start.setHours(0, 0, 0, 0);
  const end = new Date(endDayMs);
  end.setHours(0, 0, 0, 0);
  if (start.getTime() > end.getTime()) return [];
  const out: number[] = [];
  const d = new Date(start);
  while (d.getTime() <= end.getTime()) {
    out.push(d.getTime());
    d.setDate(d.getDate() + 1);
  }
  return out;
};
