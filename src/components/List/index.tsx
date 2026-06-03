import { ListSkeleton } from "../Skeleton/List";
import type { ListProps } from "./type";

/**
 * List Component
 * Reusable table/list component with configurable columns
 */
export const List = <T extends Record<string, any>>({
  columns,
  data,
  actions,
  actionItems,
  onRowClick,
  loading = false,
  columnFractions,
}: ListProps<T>) => {
  const getValue = (record: T, key: string) => {
    return key.split(".").reduce((obj, k) => obj?.[k], record);
  };

  // Calculate grid template columns
  const gridTemplateColumns = (() => {
    // If columnFractions is provided, use it; otherwise use equal fractions
    const fractions =
      columnFractions && columnFractions.length === columns.length
        ? columnFractions
        : columns.map(() => 1);

    // Build grid template: all columns use fractions
    return fractions.map((f) => `${f}fr`).join(" ");
  })();

  if (loading) {
    return <ListSkeleton />;
  }

  return (
    <div className="w-full">
      {/* Grid Table */}
      <div className="bg-white border border-gray-200 overflow-hidden rounded-xl shadow-sm">
        <div className="overflow-x-auto">
          {/* Grid Header */}
          <div
            className="grid bg-gradient-to-b from-gray-50 to-gray-100/50 border-b-2 border-gray-200"
            style={{ gridTemplateColumns: gridTemplateColumns }}
          >
            {columns.map((column) => (
              <div
                key={column.key}
                className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider"
              >
                {column.title}
              </div>
            ))}
          </div>

          {/* Grid Body */}
          {data.length === 0 ? (
            <div
              className="grid px-6 py-16 text-center bg-white"
              style={{
                gridTemplateColumns: gridTemplateColumns,
              }}
            >
              <div
                className="flex flex-col items-center justify-center"
                style={{
                  gridColumn: `1 / ${columns.length + (actions || actionItems ? 2 : 1)}`,
                }}
              >
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                    />
                  </svg>
                </div>
                <p className="text-gray-500 font-medium text-base">
                  No data available
                </p>
                <p className="text-gray-400 text-sm mt-1">
                  Try adjusting your filters or search criteria
                </p>
              </div>
            </div>
          ) : (
            <>
              {data.map((record, rowIndex) => {
                const actualIndex = rowIndex;
                const isEven = rowIndex % 2 === 0;

                return (
                  <div
                    key={rowIndex}
                    onClick={() => onRowClick?.(record, actualIndex)}
                    className={`grid transition-all duration-200 group border-b border-gray-100 ${
                      isEven ? "bg-white" : "bg-gray-50/50"
                    } ${
                      onRowClick
                        ? "cursor-pointer hover:bg-blue-50/50 hover:shadow-sm"
                        : "hover:bg-gray-100/50"
                    }`}
                    style={{ gridTemplateColumns: gridTemplateColumns }}
                  >
                    {columns.map((column) => {
                      const value = getValue(record, column.key);
                      return (
                        <div
                          key={column.key}
                          className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap overflow-hidden text-ellipsis"
                        >
                          {column.render ? (
                            column.render(value, record, actualIndex)
                          ) : value != null && String(value).trim() !== "" ? (
                            String(value)
                          ) : (
                            <span className="text-gray-400 italic">N/A</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
