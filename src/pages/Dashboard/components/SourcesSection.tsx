import { ChevronDown, ChevronUp, GitBranch, Tag } from "lucide-react";
import { useMemo, useState } from "react";
import { SOURCE_TAGS_PREVIEW_LIMIT } from "../static";
import type { SourceTag, SourcesSectionProps } from "../types";
import { DeltaBadge } from "./DeltaBadge";

function tagDisplay(tag: SourceTag): string {
  return [tag.name, tag.reason].filter(Boolean).join(" • ");
}

function sourceTagKey(tag: SourceTag): string {
  return `${tag.name ?? ""}|${tag.value ?? ""}|${tag.reason ?? ""}`;
}

export function SourcesSection({
  tags,
  sources,
  compareEnabled,
}: SourcesSectionProps) {
  const tagsSorted = useMemo(
    () => [...tags].sort((a, b) => b.current - a.current),
    [tags],
  );
  const sourcesSorted = useMemo(
    () => [...sources].sort((a, b) => b.current - a.current),
    [sources],
  );

  const [tagsExpanded, setTagsExpanded] = useState(false);
  const hasMoreTags = tagsSorted.length > SOURCE_TAGS_PREVIEW_LIMIT;
  const visibleTags =
    hasMoreTags && !tagsExpanded
      ? tagsSorted.slice(0, SOURCE_TAGS_PREVIEW_LIMIT)
      : tagsSorted;
  const visibleTagsTotal = visibleTags.reduce(
    (total, tagRow) => total + tagRow.current,
    0,
  );
  const sourcesTotal = sourcesSorted.reduce(
    (total, sourceRow) => total + sourceRow.current,
    0,
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg">
      <div className="border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white px-6 py-4">
        <h2 className="text-xl font-bold text-gray-900">
          Source tags & order source
        </h2>
        <p className="mt-1 text-sm text-gray-600">
          Labels and attribution buckets
        </p>
      </div>
      <div className="grid gap-0 border-b border-gray-100 md:grid-cols-2 md:divide-x md:divide-gray-100">
        <div className="p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-900">
              <Tag className="h-4 w-4 text-blue-600" strokeWidth={2} />
              Source tags
            </h3>
            {hasMoreTags ? (
              <button
                type="button"
                onClick={() => setTagsExpanded((v) => !v)}
                aria-expanded={tagsExpanded}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-gray-200 bg-white px-2.5 py-1 text-xs font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
              >
                {tagsExpanded ? (
                  <>
                    Collapse
                    <ChevronUp className="h-3.5 w-3.5" strokeWidth={2} />
                  </>
                ) : (
                  <>
                    Show all ({tagsSorted.length})
                    <ChevronDown className="h-3.5 w-3.5" strokeWidth={2} />
                  </>
                )}
              </button>
            ) : null}
          </div>
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full min-w-[320px] text-left text-sm">
              <thead className="border-b border-gray-200 bg-gray-50">
                <tr>
                  <th className="px-3 py-2 font-semibold text-gray-700">Tag</th>
                  <th className="px-3 py-2 text-right font-semibold text-gray-700">
                    Orders
                  </th>
                  <th className="px-3 py-2 text-right font-semibold text-gray-700">
                    %
                  </th>
                  {compareEnabled ? (
                    <th className="px-3 py-2 text-right font-semibold text-gray-700">
                      Δ
                    </th>
                  ) : null}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {visibleTags.map((row) => {
                  const percentage =
                    visibleTagsTotal > 0
                      ? (row.current / visibleTagsTotal) * 100
                      : 0;
                  return (
                    <tr
                      key={sourceTagKey(row.tag)}
                      className="hover:bg-gray-50/80"
                    >
                      <td className="max-w-[240px] truncate px-3 py-2 text-gray-900">
                        {tagDisplay(row.tag)}
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums text-gray-800">
                        {row.current.toLocaleString("en-AE", {
                          maximumFractionDigits: 0,
                        })}
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums text-gray-500">
                        {percentage.toFixed(0)}
                      </td>
                      {compareEnabled ? (
                        <td className="px-3 py-2 text-right">
                          <DeltaBadge
                            percent={row.percent}
                            absolute={row.absolute}
                          />
                        </td>
                      ) : null}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <div className="p-6">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900">
            <GitBranch className="h-4 w-4 text-blue-600" strokeWidth={2} />
            Order source
          </h3>
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full min-w-[260px] text-left text-sm">
              <thead className="border-b border-gray-200 bg-gray-50">
                <tr>
                  <th className="px-3 py-2 font-semibold text-gray-700">
                    Source
                  </th>
                  <th className="px-3 py-2 text-right font-semibold text-gray-700">
                    Orders
                  </th>
                  <th className="px-3 py-2 text-right font-semibold text-gray-700">
                    %
                  </th>
                  {compareEnabled ? (
                    <th className="px-3 py-2 text-right font-semibold text-gray-700">
                      Δ
                    </th>
                  ) : null}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {sourcesSorted.map((row) => {
                  const percentage =
                    sourcesTotal > 0 ? (row.current / sourcesTotal) * 100 : 0;
                  return (
                    <tr key={row.key} className="hover:bg-gray-50/80">
                      <td className="px-3 py-2 font-medium text-gray-900">
                        {row.key}
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums text-gray-800">
                        {row.current.toLocaleString("en-AE", {
                          maximumFractionDigits: 0,
                        })}
                      </td>
                      <td className="px-3 py-2 text-right tabular-nums text-gray-500">
                        {percentage.toFixed(0)}
                      </td>
                      {compareEnabled ? (
                        <td className="px-3 py-2 text-right">
                          <DeltaBadge
                            percent={row.percent}
                            absolute={row.absolute}
                          />
                        </td>
                      ) : null}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
