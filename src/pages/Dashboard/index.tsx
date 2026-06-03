import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { get } from "../../service/networkHandler";
import { ORDER_BASE_URL } from "../../service/endpoints";
import { ChannelsCard } from "./components/ChannelsCard";
import { DashboardHeader } from "./components/DashboardHeader";
import { HourlyBreakdownCard } from "./components/HourlyBreakdownCard";
import { PaymentMixCard } from "./components/PaymentMixCard";
import { SourcesSection } from "./components/SourcesSection";
import { SummaryCards } from "./components/SummaryCards";
import { DashboardSkeleton } from "../../components/Skeleton";
import { DASHBOARD_QUERY_PARAMS, DAY_IN_MS } from "./static";
import type {
  DashboardDateState,
  DashboardMetricsResponse,
  DateMode,
  OrderDashboardMetrics,
} from "./types";

export const Dashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loadingMetrics, setLoadingMetrics] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [dashboardMetrics, setDashboardMetrics] =
    useState<OrderDashboardMetrics | null>(null);

  const dateState = useMemo<DashboardDateState>(() => {
    const getStartOfDayMs = (dateMs: number) => {
      const date = new Date(dateMs);
      date.setHours(0, 0, 0, 0);
      return date.getTime();
    };

    const getDateMsFromIso = (dateIso: string | null) => {
      if (!dateIso) return null;
      const [year, month, day] = dateIso.split("-").map(Number);
      if (!year || !month || !day) return null;
      const date = new Date(year, month - 1, day);
      if (Number.isNaN(date.getTime())) return null;
      return getStartOfDayMs(date.getTime());
    };
    const todayMs = getStartOfDayMs(Date.now());
    const mode: DateMode =
      searchParams.get(DASHBOARD_QUERY_PARAMS.mode) === "range"
        ? "range"
        : "single";
    const defaultCurrentFromMs =
      mode === "range" ? getStartOfDayMs(todayMs - 6 * DAY_IN_MS) : todayMs;
    const currentFromMs =
      getDateMsFromIso(searchParams.get(DASHBOARD_QUERY_PARAMS.from)) ??
      defaultCurrentFromMs;
    const currentToMs =
      getDateMsFromIso(searchParams.get(DASHBOARD_QUERY_PARAMS.to)) ?? todayMs;
    const compareEnabled =
      searchParams.get(DASHBOARD_QUERY_PARAMS.compare) === "1";
    const currentRangeLengthDays =
      Math.round((currentToMs - currentFromMs) / DAY_IN_MS) + 1;
    const defaultPreviousToMs = getStartOfDayMs(currentFromMs - DAY_IN_MS);
    const defaultPreviousFromMs = getStartOfDayMs(
      defaultPreviousToMs - (currentRangeLengthDays - 1) * DAY_IN_MS,
    );
    const previousFromMs =
      getDateMsFromIso(searchParams.get(DASHBOARD_QUERY_PARAMS.previousFrom)) ??
      defaultPreviousFromMs;
    const previousToMs =
      getDateMsFromIso(searchParams.get(DASHBOARD_QUERY_PARAMS.previousTo)) ??
      defaultPreviousToMs;

    return {
      mode,
      currentFromMs,
      currentToMs,
      compareEnabled,
      previousFromMs,
      previousToMs,
    };
  }, [searchParams]);

  const updateQueryParams = useCallback(
    (patch: Record<string, string | null | undefined>) => {
      setSearchParams(
        (previousSearchParams) => {
          const nextSearchParams = new URLSearchParams(previousSearchParams);
          for (const [key, value] of Object.entries(patch)) {
            if (value == null || value === "") nextSearchParams.delete(key);
            else nextSearchParams.set(key, value);
          }
          return nextSearchParams;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const handleDateStateChange = useCallback(
    (nextDateState: DashboardDateState) => {
      const getIsoDate = (dateMs: number) => {
        const date = new Date(dateMs);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
      };

      updateQueryParams({
        [DASHBOARD_QUERY_PARAMS.mode]: nextDateState.mode,
        [DASHBOARD_QUERY_PARAMS.from]: getIsoDate(nextDateState.currentFromMs),
        [DASHBOARD_QUERY_PARAMS.to]: getIsoDate(nextDateState.currentToMs),
        [DASHBOARD_QUERY_PARAMS.compare]: nextDateState.compareEnabled
          ? "1"
          : "0",
        [DASHBOARD_QUERY_PARAMS.previousFrom]: nextDateState.compareEnabled
          ? getIsoDate(nextDateState.previousFromMs)
          : null,
        [DASHBOARD_QUERY_PARAMS.previousTo]: nextDateState.compareEnabled
          ? getIsoDate(nextDateState.previousToMs)
          : null,
      });
    },
    [updateQueryParams],
  );

  const fetchDashboardMetrics = useCallback(async () => {
    const getIsoDate = (dateMs: number) => {
      const date = new Date(dateMs);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    setLoadingMetrics(true);
    setErrorMessage("");
    setDashboardMetrics(null);
    try {
      const dashboardMetricsResponse = await get<DashboardMetricsResponse>(
        `${ORDER_BASE_URL}/dashboard/metrics`,
        {
          params: {
            currFromDate: getIsoDate(dateState.currentFromMs),
            currToDate: getIsoDate(dateState.currentToMs),
            ...(dateState.compareEnabled
              ? {
                  prevFromDate: getIsoDate(dateState.previousFromMs),
                  prevToDate: getIsoDate(dateState.previousToMs),
                }
              : {}),
          },
        },
      );
      setDashboardMetrics(dashboardMetricsResponse.data);
    } catch (error) {
      console.error(error);
      setErrorMessage("Failed to load dashboard");
      setDashboardMetrics(null);
    } finally {
      setLoadingMetrics(false);
    }
  }, [dateState]);

  useEffect(() => {
    void fetchDashboardMetrics();
  }, [fetchDashboardMetrics]);

  if (loadingMetrics) return <DashboardSkeleton />;

  return (
    <div className="min-h-full bg-gradient-to-br from-gray-50 via-white to-gray-50 p-6 lg:p-8">
      <div className="mx-auto w-full max-w-none space-y-6">
        <DashboardHeader state={dateState} onChange={handleDateStateChange} />

        {errorMessage ? (
          <div
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
            role="alert"
          >
            {errorMessage}
          </div>
        ) : null}

        {dashboardMetrics && !errorMessage ? (
          <>
            <SummaryCards
              metrics={dashboardMetrics}
              compareEnabled={dateState.compareEnabled}
            />

            <div className="grid gap-6 lg:grid-cols-2">
              <PaymentMixCard
                cod={dashboardMetrics.totals.cod}
                online={dashboardMetrics.totals.online}
                compareEnabled={dateState.compareEnabled}
              />
              <ChannelsCard
                items={dashboardMetrics.channelBreakdown}
                compareEnabled={dateState.compareEnabled}
              />
            </div>

            <SourcesSection
              tags={dashboardMetrics.sourceTagBreakdown}
              sources={dashboardMetrics.sourceBreakdown}
              compareEnabled={dateState.compareEnabled}
            />

            <HourlyBreakdownCard
              rows={dashboardMetrics.hourlyOrders}
              currency={dashboardMetrics.currency}
              compareEnabled={dateState.compareEnabled}
            />
          </>
        ) : null}
      </div>
    </div>
  );
};
