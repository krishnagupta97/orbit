import {
  ORDER_LIST_STATUS_FILTERS,
  formatOrderStatusTabLabel,
} from "../../constants/orderListStatus";
import type { SelectOption } from "../../components/Selector/type";
import type {
  ExportFormat,
  ExportFormatOption,
  ReportType,
  ReportTypeOption,
} from "./type";

export const MAX_RANGE_DAYS = 62;

export const DEFAULT_REPORT_TYPE: ReportType = "SALES_REPORT";

export const DEFAULT_EXPORT_FORMAT: ExportFormat = "csv";

export const DEFAULT_STATUS_FILTER = "all";

export const STATUS_OPTIONS: SelectOption[] = [
  { value: DEFAULT_STATUS_FILTER, label: "All statuses" },
  ...ORDER_LIST_STATUS_FILTERS.map((status) => ({
    value: status,
    label: formatOrderStatusTabLabel(status),
  })),
];

export const REPORT_TYPES: ReportTypeOption[] = [
  { value: "SALES_REPORT", label: "Sales report" },
  { value: "OPS_REPORT", label: "OPS report" },
];

export const EXPORT_FORMATS: ExportFormatOption[] = [
  { value: "csv", label: "CSV" },
  { value: "xlsx", label: "Excel (.xlsx)" },
];
