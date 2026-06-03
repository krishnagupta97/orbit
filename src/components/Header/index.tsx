import { useId, useState } from "react";
import { Search } from "lucide-react";
import type { HeaderProps } from "./type";

export const Header = ({
  title,
  description,
  searchPlaceholder,
  onSearch,
  actions,
  searchValue: controlledSearchValue,
  children,
  filters,
}: HeaderProps) => {
  const searchFieldId = useId();
  const [internalSearchValue, setInternalSearchValue] = useState("");
  const searchValue =
    controlledSearchValue !== undefined
      ? controlledSearchValue
      : internalSearchValue;

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (controlledSearchValue === undefined) {
      setInternalSearchValue(value);
    }
    onSearch?.(value);
  };

  const hasToolbar = Boolean(searchPlaceholder || filters || actions);

  return (
    <div className="mb-4">
      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          {title && (
            <h1 className="text-2xl sm:text-3xl font-bold text-black tracking-tight">
              {title}
            </h1>
          )}

          {description && (
            <p className="mt-1 text-sm text-gray-600 leading-snug max-w-3xl">
              {description}
            </p>
          )}
        </div>
        {children && <div className="flex-shrink-0">{children}</div>}
      </div>

      {hasToolbar && (
        <div className="flex min-w-0 flex-col gap-3 lg:flex-row lg:items-stretch lg:justify-between lg:gap-4">
          {searchPlaceholder && (
            <div className="flex min-w-0 w-full flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 lg:min-w-0 lg:flex-1">
              <div className="w-full max-w-full shrink-0 sm:w-[500px] sm:flex-none">
                <label htmlFor={searchFieldId} className="sr-only">
                  {searchPlaceholder}
                </label>
                <div className="group relative">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 z-[1] size-[18px] -translate-y-1/2 text-slate-400 transition-colors duration-150 group-focus-within:text-blue-600"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <input
                    id={searchFieldId}
                    type="search"
                    enterKeyHint="search"
                    autoComplete="off"
                    placeholder={searchPlaceholder}
                    value={searchValue}
                    onChange={handleSearchChange}
                    className="min-h-11 w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3.5 text-[15px] leading-snug text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.04)] placeholder:text-slate-400 transition-[border-color,box-shadow] duration-150 hover:border-slate-300 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/12"
                  />
                </div>
              </div>
            </div>
          )}
          {(filters || actions) && (
            <div className="flex min-w-0 w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-start lg:flex-1 lg:justify-end">
              {filters && (
                <div className="flex min-w-0 w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch sm:justify-end">
                  {filters}
                </div>
              )}
              {actions && (
                <div className="flex flex-wrap items-center gap-2">
                  {actions}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
