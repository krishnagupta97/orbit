export function mergeCsvText(parts: string[]): string {
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0]!.trimEnd();

  const first = parts[0]!.trimEnd();
  const out: string[] = [first];
  for (let i = 1; i < parts.length; i += 1) {
    const lines = parts[i]!.trim().split(/\r?\n/);
    if (lines.length <= 1) continue;
    out.push(...lines.slice(1));
  }
  return out.join("\n");
}

export function buildOrdersExportFilename(
  fromIso: string,
  toIso: string,
  statusFilter: string | undefined,
  ext: "csv" | "xlsx",
  reportType: "SALES_REPORT" | "OPS_REPORT",
): string {
  const stem = reportType === "OPS_REPORT" ? "ops_report" : "sales_report";
  const base = `${stem}-${fromIso}-to-${toIso}`;
  const suffix = `.${ext}`;
  if (statusFilter && statusFilter !== "all") {
    return `${base}-${statusFilter}${suffix}`;
  }
  return `${base}${suffix}`;
}
