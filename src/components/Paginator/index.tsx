import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PaginatorProps } from "./type";

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

function useNarrowPaginator() {
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return narrow;
}

export const Paginator = ({
  currentPage,
  totalPages,
  onPageChange,
  pageSize,
  onPageSizeChange,
  loading = false,
}: PaginatorProps) => {
  const narrow = useNarrowPaginator();

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newPageSize = Number(e.target.value);
    onPageSizeChange(newPageSize);
  };

  const showPagination = totalPages > 0;

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = narrow ? 5 : 7;
    const sidePages = narrow ? 1 : 2;

    if (totalPages <= maxVisible) {
      for (let i = 0; i < totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(0);

      let startPage = Math.max(1, currentPage - sidePages);
      let endPage = Math.min(totalPages - 2, currentPage + sidePages);

      if (currentPage <= sidePages + 1) {
        endPage = Math.min(maxVisible - 2, totalPages - 2);
      }

      if (currentPage >= totalPages - sidePages - 2) {
        startPage = Math.max(1, totalPages - maxVisible + 1);
      }

      if (startPage > 1) {
        pages.push("ellipsis-start");
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }

      if (endPage < totalPages - 2) {
        pages.push("ellipsis-end");
      }

      pages.push(totalPages - 1);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  const handlePageChange = (page: number) => {
    if (page >= 0 && page < totalPages && page !== currentPage && !loading) {
      onPageChange(page);
    }
  };

  const navBtnClass =
    "flex shrink-0 cursor-pointer items-center justify-center rounded-md border border-gray-300 bg-white text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 h-9 w-9 md:h-10 md:w-10";

  const pageBtnClass = (active: boolean) =>
    [
      "flex shrink-0 cursor-pointer items-center justify-center rounded-md border px-2.5 text-xs transition-colors md:min-w-10 md:px-3 md:text-sm md:h-10 h-9 min-w-[2.25rem]",
      active
        ? "border-blue-600 bg-blue-600 font-semibold text-white"
        : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50",
      loading ? "cursor-not-allowed opacity-50" : "",
    ].join(" ");

  return (
    <div className="flex w-full min-w-0 max-w-full flex-col items-stretch gap-4 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-6 sm:py-6">
      <div className="flex shrink-0 items-center justify-center gap-2 sm:justify-start">
        <label
          htmlFor="page-size-select"
          className="whitespace-nowrap text-xs text-gray-700 md:text-sm"
        >
          Show:
        </label>
        <select
          id="page-size-select"
          value={pageSize}
          onChange={handlePageSizeChange}
          disabled={loading}
          className="h-9 rounded-md border border-gray-300 bg-white px-2.5 text-sm text-gray-700 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50 md:h-10 md:px-3"
        >
          {PAGE_SIZE_OPTIONS.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      {showPagination && (
        <div className="flex min-w-0 w-full flex-nowrap items-center justify-center gap-1.5 sm:w-auto md:gap-2">
          <button
            type="button"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 0 || loading}
            className={navBtnClass}
            aria-label="Previous page"
          >
            <ChevronLeft className="size-5" />
          </button>

          <div className="scrollbar-hide flex max-w-[min(100vw-7rem,calc(100%-4.75rem))] flex-nowrap items-center gap-0.5 overflow-x-auto overscroll-x-contain py-0.5 sm:max-w-none sm:flex-wrap sm:justify-center sm:overflow-visible md:gap-1">
            {pageNumbers.map((page, index) => {
              if (page === "ellipsis-start" || page === "ellipsis-end") {
                return (
                  <span
                    key={`ellipsis-${index}`}
                    className="shrink-0 px-1 text-gray-500 md:px-2"
                  >
                    ...
                  </span>
                );
              }

              const pageNum = page as number;
              const isActive = pageNum === currentPage;

              return (
                <button
                  type="button"
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  disabled={loading}
                  className={pageBtnClass(isActive)}
                  aria-label={`Go to page ${pageNum + 1}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {pageNum + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage >= totalPages - 1 || loading}
            className={navBtnClass}
            aria-label="Next page"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
};
