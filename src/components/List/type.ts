/**
 * Types for List component
 */

export interface Column<T = any> {
  key: string;
  title: string;
  render?: (value: any, record: T, index: number) => React.ReactNode;
  width?: string | number;
}

export interface ActionItem<T = any> {
  label: string;
  icon: React.ReactNode;
  onClick: (record: T, index: number) => void;
  className?: string;
}

export interface Tab {
  value: string;
  label: string;
  count?: number;
}

export interface ListProps<T = any> {
  columns: Column<T>[];
  data: T[];
  actions?: (record: T, index: number) => React.ReactNode;
  actionItems?: (record: T, index: number) => ActionItem<T>[];
  onRowClick?: (record: T, index: number) => void;
  loading?: boolean;
  columnFractions?: number[]; // Array of fractions for column widths (e.g., [1, 2, 1.5, 1])
  tabs?: {
    tabs: Tab[];
    activeTab: string;
    onTabChange: (value: string) => void;
  };
}
