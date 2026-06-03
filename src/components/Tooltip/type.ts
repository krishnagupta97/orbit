import type { ReactNode } from "react";

export type TooltipSide = "right" | "left" | "top" | "bottom";

export interface TooltipProps {
  content: string;
  children: ReactNode;
  side?: TooltipSide;
}
