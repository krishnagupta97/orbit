import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { get } from "../../../service/networkHandler";
import { ORDER_BASE_URL } from "../../../service/endpoints";
import { Breadcrumbs } from "../../../components/Breadcrumbs";
import { Header } from "../../../components/Header";
import { Selector } from "../../../components/Selector";
import { Tabs } from "../../../components/Tabs";
import { Paginator } from "../../../components/Paginator";
import { ResponsiveList } from "../../../components/ResponsiveList";
import { ListSkeleton } from "../../../components/Skeleton/List";
import { DesktopTable } from "./components/DesktopTable";
import { LeadDateModeToggle } from "./components/LeadDateModeToggle";
import { LeadDatePickerPill } from "./components/LeadDatePickerPill";
import { MobileCardList } from "./components/MobileCardList";
import {
  isoDateRangeParamsToCalendarRange,
  isoDateToLocalDayMs,
  localDayMsToIso,
} from "../../../utils/date";
import {
  LEAD_TYPES,
  ALL_LEAD_TYPES,
  ALL_CART_STATUS,
  CART_STATUS_OPTIONS,
  DASH,
  DATE_MODE_PARAM,
  DEFAULT_CART_STATUS,
  EMPTY_TOTALS_BY_TYPE,
} from "./static";
import type {
  LeadListFilters,
  LeadsPagedResponse,
  LeadRow,
  LeadTotalsByType,
  LeadType,
  LeadDateMode,
} from "./type";

const isLeadType = (value: string | null): value is LeadType =>
  value != null && (LEAD_TYPES as readonly string[]).includes(value);

const getTotalLeadsCount = (totals: LeadTotalsByType) =>
  LEAD_TYPES.reduce((sum, type) => sum + totals[type], 0);

const getTodayDayMs = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

const formatPhoneLine = (
  dialCode: string | null | undefined,
  phone: string | null | undefined,
) => {
  const resolvedDialCode = dialCode?.trim() ?? "";
  const resolvedPhone = phone?.trim() ?? "";
  if (!resolvedDialCode && !resolvedPhone) return DASH;
  return [resolvedDialCode, resolvedPhone].filter(Boolean).join(" ");
};

export const LeadList = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [loadingLeads, setLoadingLeads] = useState(false);
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalsByType, setTotalsByType] =
    useState<LeadTotalsByType>(EMPTY_TOTALS_BY_TYPE);

  const todayDayMs = useMemo(() => getTodayDayMs(), []);
  const hasCartStatusParam = searchParams.has("cartStatus");

  const filters = useMemo<LeadListFilters>(() => {
    const typeParam = searchParams.get("type");
    const cartStatusParam = searchParams.get("cartStatus");
    return {
      page: Number(searchParams.get("page") ?? "0"),
      size: Number(searchParams.get("size") ?? "20"),
      type: isLeadType(typeParam) ? typeParam : ALL_LEAD_TYPES,
      cartStatus: hasCartStatusParam
        ? (cartStatusParam?.trim() || ALL_CART_STATUS)
        : DEFAULT_CART_STATUS,
      dateMode:
        searchParams.get(DATE_MODE_PARAM) === "range" ? "range" : "single",
      fromDate: searchParams.get("fromDate"),
      toDate: searchParams.get("toDate"),
    };
  }, [hasCartStatusParam, searchParams]);

  const selectedDate = useMemo(() => {
    const selectedDateRange = isoDateRangeParamsToCalendarRange(
      filters.fromDate,
      filters.toDate,
    );
    const fromDayMs =
      (filters.dateMode === "range"
        ? selectedDateRange?.from
        : isoDateToLocalDayMs(filters.fromDate ?? "")) ?? todayDayMs;
    const toDayMs =
      (filters.dateMode === "range"
        ? selectedDateRange?.to
        : isoDateToLocalDayMs(filters.toDate ?? "")) ?? fromDayMs;

    return {
      fromDayMs,
      toDayMs,
      fromDateIso: localDayMsToIso(fromDayMs),
      toDateIso: localDayMsToIso(toDayMs),
    };
  }, [filters, todayDayMs]);

  const leadTypeTabs = useMemo(
    () => [
      {
        value: ALL_LEAD_TYPES,
        label: `All (${getTotalLeadsCount(totalsByType)})`,
      },
      {
        value: "CART_ABANDONED",
        label: `ABC (${totalsByType.CART_ABANDONED})`,
      },
      {
        value: "PAYMENT_NOT_INITIATED",
        label: `PNI (${totalsByType.PAYMENT_NOT_INITIATED})`,
      },
      {
        value: "PAYMENT_NOT_CONFIRMED",
        label: `PNC (${totalsByType.PAYMENT_NOT_CONFIRMED})`,
      },
    ],
    [totalsByType],
  );

  const updateQueryParams = useCallback(
    (patch: Record<string, string | null | undefined>) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [k, v] of Object.entries(patch)) {
            if (v == null || v === "") next.delete(k);
            else next.set(k, v);
          }
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const fetchLeads = useCallback(async () => {
    if (!hasCartStatusParam) return;
    setLoadingLeads(true);
    try {
      const params: Record<string, string> = {
        page: String(filters.page),
        size: String(filters.size),
        fromDate: selectedDate.fromDateIso,
        toDate: selectedDate.toDateIso,
      };
      if (filters.type !== ALL_LEAD_TYPES) {
        params.type = filters.type;
      }
      if (filters.cartStatus !== ALL_CART_STATUS) {
        params.cartStatus = filters.cartStatus;
      }

      const response = await get<LeadsPagedResponse>(
        `${ORDER_BASE_URL}/abandoned-carts`,
        { params },
      );
      setLeads(response.data);
      setTotalPages(response.totalPages ?? 0);
      setTotalsByType({
        ...EMPTY_TOTALS_BY_TYPE,
        ...(response.totalsByType ?? {}),
      });
    } catch (err: unknown) {
      console.error("Failed to fetch leads:", err);
      setLeads([]);
      setTotalPages(0);
      setTotalsByType(EMPTY_TOTALS_BY_TYPE);
    } finally {
      setLoadingLeads(false);
    }
  }, [filters, hasCartStatusParam, selectedDate]);

  const handlePageChange = (newPage: number) => {
    updateQueryParams({ page: String(newPage) });
  };

  const handlePageSizeChange = (newPageSize: number) => {
    updateQueryParams({ size: String(newPageSize), page: "0" });
  };

  const handleLeadTypeChange = (value: string) => {
    updateQueryParams({
      type: value === ALL_LEAD_TYPES ? null : value,
      page: "0",
    });
  };

  const handleStatusChange = (value: string) => {
    updateQueryParams({ cartStatus: value || DEFAULT_CART_STATUS, page: "0" });
  };

  const handleLeadDateModeChange = (mode: LeadDateMode) => {
    updateQueryParams({
      [DATE_MODE_PARAM]: mode === "single" ? null : mode,
      fromDate: selectedDate.fromDateIso,
      toDate: selectedDate.toDateIso,
      page: "0",
    });
  };

  const handleLeadDateChange = (fromMs: number, toMs: number) => {
    updateQueryParams({
      fromDate: localDayMsToIso(fromMs),
      toDate: localDayMsToIso(toMs),
      page: "0",
    });
  };

  const handleOpenLeadDetails = (cartId: number, userId: string) => {
    navigate(`/leads/${cartId}?userId=${encodeURIComponent(userId)}`);
  };

  useEffect(() => {
    if (!hasCartStatusParam) {
      updateQueryParams({ cartStatus: DEFAULT_CART_STATUS, page: "0" });
    }
  }, [hasCartStatusParam, updateQueryParams]);

  useEffect(() => {
    void fetchLeads();
  }, [fetchLeads]);

  return (
    <div className="h-full px-3 py-5 sm:px-4 sm:py-6 md:px-8 md:py-8">
      <div className="mb-5 hidden md:mb-6 md:block">
        <Breadcrumbs
          items={[
            { label: "Home", onClick: () => navigate("/") },
            { label: "Leads" },
          ]}
        />
      </div>
      <Header
        title="Leads"
        description="Leads with last activity time."
      >
        <div className="flex flex-wrap items-center justify-end gap-3">
          <Selector
            options={[...CART_STATUS_OPTIONS]}
            value={filters.cartStatus}
            onChange={(value) => handleStatusChange(value ?? "")}
            placeholder="Status"
            isClearable={false}
            minWrapperClass="min-w-[150px]"
          />
          <LeadDatePickerPill
            mode={filters.dateMode}
            fromMs={selectedDate.fromDayMs}
            toMs={selectedDate.toDayMs}
            onChange={handleLeadDateChange}
          />
          <LeadDateModeToggle
            mode={filters.dateMode}
            onChange={handleLeadDateModeChange}
          />
        </div>
      </Header>

      <div className="mt-6 w-full">
        <div className="mb-4">
          <Tabs
            tabs={leadTypeTabs}
            activeTab={filters.type}
            onTabChange={handleLeadTypeChange}
          />
        </div>

        {loadingLeads && leads.length === 0 ? (
          <ListSkeleton />
        ) : leads.length === 0 && !loadingLeads ? (
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white px-6 py-16 text-center text-slate-500 shadow-sm shadow-slate-200/50 ring-1 ring-slate-900/5">
            No leads found.
          </div>
        ) : (
          <>
            <ResponsiveList
              mobile={
                <MobileCardList
                  leads={leads}
                  onOpen={handleOpenLeadDetails}
                  phoneLine={formatPhoneLine}
                />
              }
              desktop={
                <DesktopTable
                  leads={leads}
                  onOpen={handleOpenLeadDetails}
                  phoneLine={formatPhoneLine}
                />
              }
            />
          </>
        )}

        <Paginator
          currentPage={filters.page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          pageSize={filters.size}
          onPageSizeChange={handlePageSizeChange}
          loading={loadingLeads}
        />
      </div>
    </div>
  );
};
