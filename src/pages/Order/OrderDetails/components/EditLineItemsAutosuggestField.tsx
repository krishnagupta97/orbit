import { useCallback, useEffect, useId, useState } from "react";
import { get } from "../../../../service/networkHandler";
import { ORDER_ADMIN_BASE_URL } from "../../../../service/endpoints";
import { getEditLineItemProductDisplayName } from "../utils";
import type {
  AdminProductsAutosuggestApiResponse,
  AutosuggestFieldProps,
  AutosuggestProduct,
} from "../type";

export const EditLineItemsAutosuggestField = ({
  productType,
  label,
  placeholder,
  disabled,
  onProductSelect,
}: AutosuggestFieldProps) => {
  const suggestionsListId = useId();
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const [productSuggestions, setProductSuggestions] = useState<
    AutosuggestProduct[]
  >([]);

  const fetchProductSuggestions = useCallback(
    async (
      searchTerm: string,
      size: number,
    ): Promise<AutosuggestProduct[]> => {
      const trimmedSearchTerm = searchTerm.trim();
      if (!trimmedSearchTerm) return [];
      const response = await get<AdminProductsAutosuggestApiResponse>(
        `${ORDER_ADMIN_BASE_URL}/products/autosuggest`,
        {
          params: {
            q: trimmedSearchTerm,
            type: productType,
            size: String(size),
          },
        },
      );
      return response.data.products;
    },
    [productType],
  );

  useEffect(() => {
    if (!showSuggestions || !searchQuery.trim()) {
      return;
    }
    const searchDebounceTimer = window.setTimeout(() => {
      setIsLoadingSuggestions(true);
      fetchProductSuggestions(searchQuery, 10)
        .then(setProductSuggestions)
        .catch(() => setProductSuggestions([]))
        .finally(() => setIsLoadingSuggestions(false));
    }, 400);
    return () => window.clearTimeout(searchDebounceTimer);
  }, [searchQuery, showSuggestions, fetchProductSuggestions]);

  return (
    <div className="relative">
      <label className="block text-sm font-semibold text-slate-700 mb-1.5">
        {label}
      </label>
      <input
        type="search"
        value={searchQuery}
        onChange={(e) => {
          setSearchQuery(e.target.value);
          setShowSuggestions(true);
        }}
        onFocus={() => setShowSuggestions(true)}
        onBlur={() => {
          window.setTimeout(() => setShowSuggestions(false), 180);
        }}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete="off"
        role="combobox"
        aria-expanded={showSuggestions}
        aria-controls={suggestionsListId}
        className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {showSuggestions && (searchQuery.trim() || isLoadingSuggestions) ? (
        <ul
          id={suggestionsListId}
          role="listbox"
          className="absolute z-30 mt-1.5 max-h-[min(22rem,55vh)] w-full overflow-auto rounded-xl border border-slate-200 bg-white py-2 text-base shadow-xl"
        >
          {isLoadingSuggestions ? (
            <li className="px-4 py-3 text-slate-500">Searching…</li>
          ) : productSuggestions.length === 0 ? (
            <li className="px-4 py-3 text-slate-500">No matches</li>
          ) : (
            productSuggestions.map((product) => (
              <li key={`${product.productId}-${product.sku ?? ""}`}>
                <button
                  type="button"
                  className="flex w-full gap-4 px-4 py-3 text-left hover:bg-slate-50 active:bg-slate-100"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    onProductSelect(product);
                    setSearchQuery("");
                    setShowSuggestions(false);
                    setProductSuggestions([]);
                  }}
                >
                  {product.smallImageUrl ? (
                    <img
                      src={product.smallImageUrl}
                      alt=""
                      className="size-16 sm:size-20 shrink-0 rounded-lg border border-slate-100 object-cover shadow-sm"
                    />
                  ) : (
                    <div className="size-16 sm:size-20 shrink-0 rounded-lg border border-dashed border-slate-200 bg-slate-50" />
                  )}
                  <span className="min-w-0 flex-1 py-0.5">
                    <span className="block text-base font-semibold text-slate-900 leading-snug line-clamp-3">
                      {getEditLineItemProductDisplayName(product)}
                    </span>
                    {product.sku ? (
                      <span className="mt-1 block text-xs font-mono text-slate-600">
                        SKU {product.sku}
                      </span>
                    ) : null}
                    {product.price != null && product.currency ? (
                      <span className="mt-1 inline-block text-sm font-medium text-slate-700">
                        {product.currency}{" "}
                        {Number(product.price).toLocaleString()}
                      </span>
                    ) : null}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
};
