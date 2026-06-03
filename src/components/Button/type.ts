import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "softDanger"
  | "softPrimary"
  | "danger"
  | "dark"
  | "ghost"
  | "icon"
  | "iconDanger"
  | "overlay";

export type ButtonSize = "sm" | "md";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  /** `sm` = compact (header, forms); `md` = dialog / wide CTAs */
  size?: ButtonSize;
  /** Optional for icon-only or invisible controls (e.g. overlay); pair with `aria-label` when empty. */
  children?: ReactNode;
}
