/**
 * Types for Popup component
 */

import type { ReactNode } from "react";

export interface PopupProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "small" | "medium" | "large" | "xlarge";
}
