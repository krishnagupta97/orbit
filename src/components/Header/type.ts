import type { ReactNode } from "react";

export interface HeaderProps {
  title?: string;
  description?: string;
  searchPlaceholder?: string;
  onSearch?: (value: string) => void;
  actions?: ReactNode;
  searchValue?: string;
  children?: ReactNode;
  filters?: ReactNode;
}
