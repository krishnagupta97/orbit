import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Download } from "lucide-react";
import { toast } from "react-toastify";
import { getBlob } from "../../service/networkHandler";
import { ORDER_BASE_URL } from "../../service/endpoints";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { Button } from "../../components/Button";
import { Header } from "../../components/Header";
import { Calendar } from "../../components/Calendar";
import { Selector } from "../../components/Selector";
import {
  eachLocalDayMsInRange,
  localDayMsToDdMmYyyy,
  localDayMsToIso,
} from "../../utils/date";
import { mergeCsvText, buildOrdersExportFilename } from "../../utils/csvExport";
import { mergedCsvToXlsxBlob } from "../../utils/mergedCsvToXlsx";
import {
  DEFAULT_EXPORT_FORMAT,
  DEFAULT_REPORT_TYPE,
  DEFAULT_STATUS_FILTER,
  EXPORT_FORMATS,
  MAX_RANGE_DAYS,
  REPORT_TYPES,
  STATUS_OPTIONS,
} from "./static";
import type {
  ExportFormat,
  ReportExportParams,
  ReportType,
  StatusFilter,
} from "./type";

export const Reports = () => {
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState<StatusFilter>(
    DEFAULT_STATUS_FILTER,
  );
  const [reportType, setReportType] = useState<ReportType>(DEFAULT_REPORT_TYPE);
  const [loading, setLoading] = useState(false);
  const [startDateMs, setStartDateMs] = useState<number | null>(null);
  const [endDateMs, setEndDateMs] = useState<number | null>(null);
  const [exportFormat, setExportFormat] = useState<ExportFormat>(
    DEFAULT_EXPORT_FORMAT,
  );

  const dateError = useMemo(() => {
    if (startDateMs == null || endDateMs == null) return "";
    const a = new Date(startDateMs);
    a.setHours(0, 0, 0, 0);
    const b = new Date(endDateMs);
    b.setHours(0, 0, 0, 0);
    if (a.getTime() > b.getTime()) {
      return "End date must be on or after the start date.";
    }
    const days = eachLocalDayMsInRange(a.getTime(), b.getTime());
    if (days.length > MAX_RANGE_DAYS) {
      return `Date range must be at most ${MAX_RANGE_DAYS} days.`;
    }
    return "";
  }, [startDateMs, endDateMs]);

  const handleDownload = async () => {
    if (startDateMs == null || endDateMs == null) {
      toast.error("Select a start and end date.");
      return;
    }
    if (dateError) {
      toast.error(dateError);
      return;
    }
    setLoading(true);
    try {
      const start = new Date(startDateMs!);
      start.setHours(0, 0, 0, 0);
      const end = new Date(endDateMs!);
      end.setHours(0, 0, 0, 0);
      const dayList = eachLocalDayMsInRange(start.getTime(), end.getTime());

      const fromIso = localDayMsToIso(start.getTime());
      const toIso = localDayMsToIso(end.getTime());

      const textParts: string[] = [];
      for (const dayMs of dayList) {
        const deliveryDate = localDayMsToDdMmYyyy(dayMs);
        const params: ReportExportParams = {
          reportType,
          deliveryDate,
          fileFormat: "csv",
        };
        if (statusFilter && statusFilter !== DEFAULT_STATUS_FILTER) {
          params.status = statusFilter;
        }
        const blob = await getBlob(`${ORDER_BASE_URL}/export/csv`, { params });
        textParts.push(await blob.text());
      }

      const merged = mergeCsvText(textParts);
      const outBlob =
        exportFormat === "csv"
          ? new Blob([merged], { type: "text/csv;charset=utf-8;" })
          : mergedCsvToXlsxBlob(merged);
      const url = URL.createObjectURL(outBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = buildOrdersExportFilename(
        fromIso,
        toIso,
        statusFilter,
        exportFormat,
        reportType,
      );
      a.click();
      URL.revokeObjectURL(url);

      const kindLabel =
        reportType === "OPS_REPORT" ? "OPS report" : "Sales report";
      toast.success(
        dayList.length > 1
          ? `Saved ${kindLabel} (${dayList.length} days in one file).`
          : `${kindLabel} saved.`,
      );
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Download failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full px-3 py-5 sm:px-4 sm:py-6 md:px-8 md:py-8">
      <div className="mb-5 hidden md:mb-6 md:block">
        <Breadcrumbs
          items={[
            { label: "Home", onClick: () => navigate("/") },
            { label: "Reports" },
          ]}
        />
      </div>
      <Header
        title="Reports"
        description="Download sales or OPS order exports as CSV or Excel (.xlsx). Both formats combine the selected delivery date range into a single file."
      />

      <div className="mt-2 w-full">
        <div className="overflow-visible rounded-2xl border border-slate-200/90 bg-white shadow-sm shadow-slate-200/50 ring-1 ring-slate-900/5">
          <div className="p-4 sm:p-6 md:p-8">
            <div className="space-y-6 sm:space-y-8">
              <section
                className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-10"
                aria-labelledby="reports-filters-heading"
              >
                <h3 id="reports-filters-heading" className="sr-only">
                  Filter options
                </h3>
                <div className="min-w-0 space-y-2.5">
                  <div className="text-sm font-semibold text-slate-800">
                    Order status
                  </div>

                  <div className="pt-0.5">
                    <Selector
                      options={STATUS_OPTIONS}
                      value={statusFilter}
                      onChange={setStatusFilter}
                      placeholder="Select status"
                      isClearable={false}
                      className="w-full"
                    />
                  </div>
                </div>
                <div className="min-w-0 space-y-2.5">
                  <div className="text-sm font-semibold text-slate-800">
                    Report type
                  </div>

                  <div className="pt-0.5">
                    <Selector
                      options={REPORT_TYPES}
                      value={reportType}
                      onChange={(v) => {
                        if (v) setReportType(v);
                      }}
                      placeholder="Select"
                      isClearable={false}
                      className="w-full"
                    />
                  </div>
                </div>
                <div className="min-w-0 space-y-2.5">
                  <div className="text-sm font-semibold text-slate-800">
                    Format
                  </div>

                  <div className="pt-0.5">
                    <Selector
                      options={EXPORT_FORMATS}
                      value={exportFormat}
                      onChange={(v) => {
                        if (v) setExportFormat(v);
                      }}
                      placeholder="Select format"
                      isClearable={false}
                      className="w-full"
                    />
                  </div>
                </div>
              </section>

              <div className="h-px bg-slate-100" aria-hidden />

              <section
                className="space-y-4"
                aria-labelledby="reports-dates-heading"
              >
                <div>
                  <h3
                    id="reports-dates-heading"
                    className="text-sm font-semibold text-slate-800"
                  >
                    Delivery date range
                    <span className="ml-1.5 text-red-500" aria-hidden>
                      *
                    </span>
                  </h3>
                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-500">
                    Required. Choose the first and last delivery day to include
                    in the file.
                  </p>
                </div>

                <div className="overflow-visible rounded-xl border border-slate-100 bg-slate-50/50 p-4 sm:p-5 md:p-6">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:gap-8">
                    <div className="min-w-0 space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                        From
                      </span>
                      <Calendar
                        mode="single"
                        placeholder="mm/dd/yyyy"
                        value={startDateMs}
                        onChange={setStartDateMs}
                      />
                    </div>
                    <div className="min-w-0 space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
                        To
                      </span>
                      <Calendar
                        mode="single"
                        placeholder="mm/dd/yyyy"
                        value={endDateMs}
                        onChange={setEndDateMs}
                      />
                    </div>
                  </div>
                </div>
              </section>

              {dateError ? (
                <div
                  className="rounded-lg border border-amber-200/80 bg-amber-50/90 px-4 py-3 text-sm text-amber-950"
                  role="alert"
                >
                  {dateError}
                </div>
              ) : null}

              <div className="flex flex-col-reverse gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between sm:pt-7">
                <p className="text-xs text-slate-500 sm:max-w-md">
                  {exportFormat === "csv" ? (
                    <>
                      The browser downloads{" "}
                      <span className="font-medium">one .csv file</span> merging
                      all days in the range. Large ranges may take a few
                      seconds.
                    </>
                  ) : (
                    <>
                      The browser downloads{" "}
                      <span className="font-medium">one .xlsx file</span> for
                      the full range (built from the same merged export data as
                      CSV). Large ranges may take a few seconds.
                    </>
                  )}
                </p>
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  disabled={loading}
                  onClick={handleDownload}
                  className="w-full min-w-[200px] shrink-0 justify-center px-8 py-3.5 text-sm font-bold shadow-md shadow-blue-500/20 sm:w-auto"
                >
                  <Download className="h-4 w-4 shrink-0" strokeWidth={2.25} />
                  {loading
                    ? "Preparing file…"
                    : exportFormat === "xlsx"
                      ? "Download XLSX"
                      : "Download CSV"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
