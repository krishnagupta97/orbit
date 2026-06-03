import * as XLSX from "xlsx";

// Build a single .xlsx workbook from merged CSV text (same columns as export/csv).
export function mergedCsvToXlsxBlob(mergedCsv: string): Blob {
  const wb = XLSX.read(mergedCsv, { type: "string", raw: true });
  const buf = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  return new Blob([buf], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
}
