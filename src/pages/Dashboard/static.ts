export const DAY_IN_MS = 24 * 60 * 60 * 1000;
export const SOURCE_TAGS_PREVIEW_LIMIT = 5;

export const CHANNEL_CARD_PALETTE = [
  {
    bg: "bg-blue-100",
    text: "text-blue-700",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    bg: "bg-indigo-100",
    text: "text-indigo-700",
    gradient: "from-indigo-500 to-violet-500",
  },
  {
    bg: "bg-cyan-100",
    text: "text-cyan-700",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    bg: "bg-teal-100",
    text: "text-teal-700",
    gradient: "from-teal-500 to-emerald-500",
  },
] as const;

export const DASHBOARD_QUERY_PARAMS = {
  mode: "mode",
  from: "from",
  to: "to",
  compare: "compare",
  previousFrom: "prevFrom",
  previousTo: "prevTo",
} as const;
