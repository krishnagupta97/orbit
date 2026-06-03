/**
 * Types for Tabs component
 */

export interface Tab {
  value: string;
  label: string;
  count?: number;
}

export interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (value: string) => void;
}
