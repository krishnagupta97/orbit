import type { ListCardProps } from "./type";

/**
 * Styled container for stacked list rows (mobile cards).
 * Pass `className` for density; use `role` / handlers for pressable rows.
 */
export const ListCard = ({
  children,
  className = "",
  padded = true,
  ...rest
}: ListCardProps) => {
  return (
    <div
      className={`rounded-xl border border-gray-200 bg-white shadow-sm shadow-gray-200/40 ring-1 ring-gray-950/5 ${
        padded ? "p-4" : ""
      } ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
};
