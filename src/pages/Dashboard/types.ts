export interface Metric {
  current: number;
  previous: number;
  absolute: number;
  percent: number | null;
}

export interface DashboardRange {
  fromDate: string;
  toDate: string;
  days: number;
}

export interface DashboardTotals {
  totalOrders: Metric;
  cod: Metric;
  online: Metric;
  totalRevenue: Metric;
  averageOrderValue: Metric;
}

export interface HourlyOrderMetrics {
  orders: Metric;
  cod: Metric;
  online: Metric;
  revenue: Metric;
  atv: Metric;
}

export interface HourlyOrder {
  hour: number;
  label: string;
  metrics: HourlyOrderMetrics;
}

export interface ComparableBreakdownItem {
  current: number;
  previous: number;
  absolute: number;
  percent: number | null;
}

export interface ChannelBreakdownItem extends ComparableBreakdownItem {
  key: string;
}

export interface SourceTag {
  name: string | null;
  value: string | null;
  reason: string | null;
}

export interface SourceTagBreakdownItem extends ComparableBreakdownItem {
  tag: SourceTag;
}

export interface SourceBreakdownItem extends ComparableBreakdownItem {
  key: string;
}

export interface OrderDashboardMetrics {
  currentRange: DashboardRange;
  previousRange: DashboardRange | null;
  currency: string;
  cancelledOrders: number;
  totals: DashboardTotals;
  hourlyOrders: HourlyOrder[];
  channelBreakdown: ChannelBreakdownItem[];
  sourceTagBreakdown: SourceTagBreakdownItem[];
  sourceBreakdown: SourceBreakdownItem[];
}

export interface DashboardMetricsResponse {
  success: boolean;
  data: OrderDashboardMetrics;
}

export type DateMode = "single" | "range";

export interface DashboardDateState {
  mode: DateMode;
  currentFromMs: number;
  currentToMs: number;
  compareEnabled: boolean;
  previousFromMs: number;
  previousToMs: number;
}

export interface DeltaBadgeProps {
  percent: number | null;
  absolute?: number;
  inverse?: boolean;
  className?: string;
}

export interface StatCardProps {
  icon: React.ReactNode;
  badge?: React.ReactNode;
  value: React.ReactNode;
  label: string;
  sublabel?: React.ReactNode;
  delta?: React.ReactNode;
}

export interface SummaryCardsProps {
  metrics: OrderDashboardMetrics;
  compareEnabled: boolean;
}

export interface PaymentMixCardProps {
  cod: Metric;
  online: Metric;
  compareEnabled: boolean;
}

export interface PaymentMixRow {
  key: "online" | "cod";
  metric: Metric;
  bg: string;
  text: string;
  bar: string;
}

export interface ChannelsCardProps {
  items: ChannelBreakdownItem[];
  compareEnabled: boolean;
}

export interface SourcesSectionProps {
  tags: SourceTagBreakdownItem[];
  sources: SourceBreakdownItem[];
  compareEnabled: boolean;
}

export interface HourlyBreakdownCardProps {
  rows: HourlyOrder[];
  currency: string;
  compareEnabled: boolean;
}

export interface DashboardHeaderProps {
  state: DashboardDateState;
  onChange: (next: DashboardDateState) => void;
}

export interface DateRangeControlsProps {
  state: DashboardDateState;
  onChange: (next: DashboardDateState) => void;
}

export interface DatePickerPillProps {
  mode: DateMode;
  fromMs: number;
  toMs: number;
  maxDate?: Date;
  leadingIcon?: React.ReactNode;
  label?: string;
  onChange: (fromMs: number, toMs: number) => void;
}
