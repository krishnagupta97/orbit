import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { get } from "../../../service/networkHandler";
import { ORDER_BASE_URL } from "../../../service/endpoints";
import { List } from "../../../components/List";
import { Header } from "../../../components/Header";
import { Breadcrumbs } from "../../../components/Breadcrumbs";
import { ResponsiveList } from "../../../components/ResponsiveList";
import { ListSkeleton } from "../../../components/Skeleton/List";
import type { Column } from "../../../components/List/type";
import type { Partner, PartnersApiResponse } from "./type";
import { EmptyState } from "./components/EmptyState";
import { MobileCardContainer } from "./components/MobileCardContainer";

export const PartnerList = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<Partner[]>([]);
  const [error, setError] = useState("");

  const fetchPartners = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await get<PartnersApiResponse>(
        `${ORDER_BASE_URL}/partners`,
      );

      if (response.success === false || response.data == null) {
        setData([]);
        setError(
          response.message?.trim() ||
            response.errorCode?.trim() ||
            "Failed to load partners",
        );
        return;
      }
      setData(response.data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message || "Failed to load partners");
      } else {
        setError("An unexpected error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchPartners();
  }, []);

  const columns: Column<Partner>[] = [
    {
      key: "name",
      title: "Name",
      render: (value) => (
        <span className="font-medium text-gray-800">{value}</span>
      ),
    },
    {
      key: "vendorId",
      title: "Vendor ID",
      render: (value) => (
        <span className="font-mono text-sm font-semibold text-gray-800">
          {value}
        </span>
      ),
    },
    {
      key: "country",
      title: "Country",
      render: (value) => <span className="text-gray-600">{value}</span>,
    },
  ];

  return (
    <div className="h-full px-4 py-6 md:py-8 md:px-8">
      <div className="mb-5 hidden md:mb-6 md:block">
        <Breadcrumbs
          items={[
            { label: "Home", onClick: () => navigate("/") },
            { label: "Partners" },
          ]}
        />
      </div>

      <Header
        title="Partners"
        description="Manage and view all active partners/vendors"
      />

      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <ListSkeleton />
      ) : data.length === 0 ? (
        error ? null : (
          <EmptyState />
        )
      ) : (
        <ResponsiveList
          mobile={<MobileCardContainer partners={data} />}
          desktop={<List columns={columns} data={data} loading={false} />}
        />
      )}
    </div>
  );
};
