import type { SelectOption } from "../../components/Selector/type";

export type ReportType = "SALES_REPORT" | "OPS_REPORT";

export type ExportFormat = "csv" | "xlsx";

export type StatusFilter = string | undefined;

export type ReportTypeOption = SelectOption<ReportType>;

export type ExportFormatOption = SelectOption<ExportFormat>;

export type ReportExportParams = Record<string, string>;
