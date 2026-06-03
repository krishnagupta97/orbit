import type { HTMLAttributes, ReactNode } from "react";

export interface ListCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** @default true */
  padded?: boolean;
}
