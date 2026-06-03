import type { ReactNode } from "react";

/** Switch between compact (card) vs full (table/grid) layouts at Tailwind `md` (≥768px). */
export interface ResponsiveListProps {
  mobile: ReactNode;
  desktop: ReactNode;
  className?: string;
}
