import type { TabsProps } from "./type";

/**
 * Tabs Component
 * Modern, polished tabs design - standalone component
 */
export const Tabs = ({ tabs, activeTab, onTabChange }: TabsProps) => {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="scrollbar-hide flex min-w-0 flex-nowrap items-center gap-x-0.5 overflow-x-auto overscroll-x-contain bg-gradient-to-b from-gray-50/50 to-white px-1.5 py-2 touch-pan-x sm:px-2 sm:py-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.value;

          return (
            <div key={tab.value} className="flex items-center px-0.5">
              <button
                onClick={() => onTabChange(tab.value)}
                type="button"
                className={`group relative flex shrink-0 items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "bg-gray-300/50 text-black"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/90 active:bg-gray-200/60"
                }`}
              >
                {/* Label */}
                <span
                  className={`text-xs sm:text-sm font-semibold transition-colors relative z-10 ${
                    isActive
                      ? "text-black"
                      : "text-gray-700 group-hover:text-gray-900"
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
