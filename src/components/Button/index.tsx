import { forwardRef } from "react";
import type { ButtonProps } from "./type";

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-2.5 text-sm",
  md: "px-6 py-2.5 text-sm font-semibold",
};

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "gap-2 rounded-xl bg-blue-600 font-bold text-white shadow-sm hover:bg-blue-700",
  secondary:
    "rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300 shadow-sm shadow-gray-500/10 hover:shadow-md hover:shadow-gray-500/20",
  softDanger:
    "rounded-xl bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 shadow-sm shadow-red-500/10 hover:shadow-md hover:shadow-red-500/20",
  softPrimary:
    "rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 shadow-sm shadow-blue-500/10 hover:shadow-md hover:shadow-blue-500/20",
  danger:
    "rounded-xl bg-red-600 text-white hover:bg-red-700 shadow-md shadow-red-500/20 hover:shadow-lg hover:shadow-red-500/30 gap-2",
  dark:
    "rounded-xl bg-gray-600 text-white hover:bg-gray-700 shadow-md shadow-gray-500/20 hover:shadow-lg hover:shadow-gray-500/30 gap-2",
  ghost:
    "rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800",
  icon:
    "rounded-lg border border-amber-200 bg-amber-50 p-2 text-amber-800 hover:bg-amber-100 hover:border-amber-300 hover:text-amber-900",
  iconDanger:
    "rounded-lg border border-red-300 bg-red-50 p-2 text-red-600 hover:bg-red-100 hover:border-red-400 hover:text-red-700",
  overlay:
    "absolute inset-0 h-full w-full max-w-none rounded-none border-0 bg-black/40 p-0 shadow-none backdrop-blur-[1px] hover:bg-black/45",
};

/**
 * Shared button: fixed variants, cursor-pointer, merges `className` last.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "sm",
      className = "",
      type = "button",
      disabled,
      children,
      ...rest
    },
    ref,
  ) => {
    const base =
      "cursor-pointer transition-colors disabled:cursor-not-allowed disabled:opacity-50";
    const layout =
      variant === "overlay" ? "" : "inline-flex items-center justify-center";
    const pad =
      variant === "overlay" || variant === "ghost" || variant === "icon" || variant === "iconDanger"
        ? ""
        : sizeClasses[size];

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        className={`${base} ${layout} ${pad} ${variantClasses[variant]} ${className}`.trim()}
        {...rest}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
