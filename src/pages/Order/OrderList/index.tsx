import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { get } from "../../../service/networkHandler";
import { ORDER_BASE_URL } from "../../../service/endpoints";
import { Header } from "../../../components/Header";
import { Breadcrumbs } from "../../../components/Breadcrumbs";
import { Calendar } from "../../../components/Calendar";
import { Tabs } from "../../../components/Tabs";
import { Paginator } from "../../../components/Paginator";
import type { DateRange } from "../../../components/Calendar/type";
import type {
  OrderGroupResponse,
  OrderListFilters,
  PagedResponse,
} from "./type";
import { CustomOrderListing } from "./components/CustomOrderListing";
import { BatchStatusMenu } from "./components/BatchStatusMenu";
import {
  getPaymentStatusBadge,
  getOrderStatusBadge,
} from "../../../utils/shared";
import {
  ORDER_LIST_STATUS_FILTERS,
  formatOrderStatusTabLabel,
} from "../../../constants/orderListStatus";
import {
  isoDateRangeParamsToCalendarRange,
  localDayMsToIso,
} from "../../../utils/date";
import { SelectedOrderCountBadge } from "./components/SelectedOrderCountBadge";

export const OrderList = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [loading, setLoading] = useState(false);
  const [orderList, setOrderList] = useState<OrderGroupResponse[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedOrderIds, setSelectedOrderIds] = useState<Set<number>>(
    () => new Set(),
  );

  const filters = useMemo<OrderListFilters>(
    () => ({
      q: searchParams.get("q") ?? "",
      status: searchParams.get("status") ?? "all",
      page: Number(searchParams.get("page") ?? "0"),
      size: Number(searchParams.get("size") ?? "20"),
      dateFrom: searchParams.get("dateFrom"),
      dateTo: searchParams.get("dateTo"),
    }),
    [searchParams],
  );

  const dateRange = useMemo(
    () => isoDateRangeParamsToCalendarRange(filters.dateFrom, filters.dateTo),
    [filters.dateFrom, filters.dateTo],
  );

  const statusTabs = useMemo(
    () => [
      { value: "all", label: "All" },
      ...ORDER_LIST_STATUS_FILTERS.map((status) => ({
        value: status,
        label: formatOrderStatusTabLabel(status),
      })),
    ],
    [],
  );

  const setQuery = useCallback(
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

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {
        page: String(filters.page),
        size: String(filters.size),
      };
      if (filters.status !== "all") params.status = filters.status;
      const qt = filters.q.trim();
      if (qt) params.search = qt;
      if (filters.dateFrom) params.deliveryDateFrom = filters.dateFrom;
      if (filters.dateTo) params.deliveryDateTo = filters.dateTo;

      const response = await get<PagedResponse<OrderGroupResponse>>(
        ORDER_BASE_URL,
        { params },
      );
      setOrderList(response.data);
      setTotalPages(response.totalPages);
    } catch (err: unknown) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const handleViewOrder = (record: OrderGroupResponse) => {
    navigate(`/order/${record.orderId}`);
  };

  const handleSearch = (value: string) => {
    setQuery({ q: value || null, page: "0" });
  };

  const handlePageChange = (newPage: number) => {
    setQuery({ page: String(newPage) });
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setQuery({ size: String(newPageSize), page: "0" });
  };

  const handleDateRangeChange = (range: DateRange) => {
    if (!range) {
      setQuery({ dateFrom: null, dateTo: null, page: "0" });
    } else {
      setQuery({
        dateFrom: localDayMsToIso(range.from),
        dateTo: localDayMsToIso(range.to),
        page: "0",
      });
    }
  };

  const handleStatusTab = (v: string) => {
    if (v === "all") setQuery({ status: null, page: "0" });
    else setQuery({ status: v, page: "0" });
  };

  const handleToggleSelectAll = useCallback(
    (checked: boolean) => {
      if (!checked) {
        setSelectedOrderIds(new Set());
        return;
      }
      setSelectedOrderIds(new Set(orderList.map((o) => o.orderId)));
    },
    [orderList],
  );

  const handleToggleRow = useCallback((orderId: number, checked: boolean) => {
    setSelectedOrderIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(orderId);
      else next.delete(orderId);
      return next;
    });
  }, []);

  const handleBatchCompleted = useCallback(() => {
    setSelectedOrderIds(new Set());
    void fetchOrders();
  }, [fetchOrders]);

  const formatDeliveryDate = (deliveryDate?: string) => {
    if (!deliveryDate) return "N/A";
    return deliveryDate;
  };

  useEffect(() => {
    setSelectedOrderIds(new Set());
  }, [filters]);

  useEffect(() => {
    void fetchOrders();
  }, [fetchOrders]);

  return (
    <div className="min-h-screen lg:p-3">
      <div className="px-3 py-4 sm:px-4 sm:py-5 md:px-5">
        <div className="mb-3 hidden md:block">
          <Breadcrumbs
            items={[
              { label: "Home", onClick: () => navigate("/") },
              { label: "Orders" },
            ]}
          />
        </div>

        <Header
          searchPlaceholder="Search orders..."
          onSearch={handleSearch}
          searchValue={filters.q}
          filters={
            <div className="flex w-full min-w-0 flex-row items-center gap-3 lg:justify-end">
              <SelectedOrderCountBadge count={selectedOrderIds.size} />
              <Calendar
                value={dateRange}
                onChange={handleDateRangeChange}
                className="order-1 min-w-0 flex-1 lg:order-2 lg:max-w-md lg:flex-none lg:w-auto [&_.custom-date-input]:h-11 [&_.custom-date-input]:min-h-[44px] [&_.custom-date-input]:rounded-xl [&_.custom-date-input]:text-base [&_.custom-date-input]:leading-snug [&_.custom-date-input]:shadow-sm [&_.custom-date-input]:transition-[border-color,box-shadow]"
              />
              <div className="order-2 shrink-0 self-center lg:order-1">
                <BatchStatusMenu
                  selectedOrderIds={selectedOrderIds}
                  onCompleted={handleBatchCompleted}
                  triggerClassName="h-11 shrink-0 self-center whitespace-nowrap px-4 shadow-sm"
                />
              </div>
            </div>
          }
        />

        <div className="mb-4">
          <Tabs
            tabs={statusTabs}
            activeTab={filters.status}
            onTabChange={handleStatusTab}
          />
        </div>

        <CustomOrderListing
          data={orderList}
          onRowClick={handleViewOrder}
          loading={loading}
          formatDeliveryDate={formatDeliveryDate}
          getPaymentStatusBadge={getPaymentStatusBadge}
          getOrderStatusBadge={getOrderStatusBadge}
          selectedOrderIds={selectedOrderIds}
          onToggleSelectAll={handleToggleSelectAll}
          onToggleRow={handleToggleRow}
        />

        <Paginator
          currentPage={filters.page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          pageSize={filters.size}
          onPageSizeChange={handlePageSizeChange}
          loading={loading}
        />
      </div>
    </div>
  );
};
