import { useCallback, useEffect, useState } from "react";
import { ChevronDown, ChevronUp, MapPin } from "lucide-react";
import type { DeliveryAddress } from "../type";
import { DialCodeCreatable } from "./DialCodeCreatable";
import { Selector } from "../../../../components/Selector";
import {
  COUNTRY_OPTIONS,
  COUNTRY_SELECT_OPTIONS,
} from "../../../../constants/countries";
import { get } from "../../../../service/networkHandler";
import { CONSUMER_CORE_BASE_URL } from "../../../../service/endpoints";
import type { GeoCity } from "../../../Order/OrderDetails/type";

export const RecipientAddressForm = ({
  deliveryAddress,
  onChangeAddress,
  defaultOpen = true,
}: {
  deliveryAddress: DeliveryAddress | null | undefined;
  onChangeAddress: (patch: Partial<DeliveryAddress>) => void;
  defaultOpen?: boolean;
}) => {
  const [showAddressFields, setShowAddressFields] = useState(defaultOpen);
  const [cities, setCities] = useState<GeoCity[]>([]);
  const [loadingCities, setLoadingCities] = useState(false);
  const [citiesLoadError, setCitiesLoadError] = useState("");

  const address = deliveryAddress ?? {};
  const selectedCountryCode = (address.countryCode ?? "QA").trim().toUpperCase();

  const fetchCities = useCallback(async (countryCode: string) => {
    setLoadingCities(true);
    setCitiesLoadError("");
    try {
      const cityList = await get<GeoCity[]>(
        `${CONSUMER_CORE_BASE_URL}/geos/cities?countryCode=${encodeURIComponent(countryCode)}`,
        {
          skipAuth: true,
        },
      );
      setCities(
        [...cityList].sort((a, b) =>
          a.name.localeCompare(b.name, undefined, { sensitivity: "base" }),
        ),
      );
    } catch (e: unknown) {
      setCities([]);
      setCitiesLoadError(
        e instanceof Error ? e.message : "Failed to load cities",
      );
    } finally {
      setLoadingCities(false);
    }
  }, []);

  const handleCountryChange = useCallback(
    (code: string | undefined) => {
      const nextCountryCode = code ?? "QA";
      const countryName =
        COUNTRY_OPTIONS.find((country) => country.code === nextCountryCode)
          ?.name ?? "";
      const currentCountryCode =
        (address.countryCode ?? "QA").trim().toUpperCase();

      if (nextCountryCode !== currentCountryCode) {
        onChangeAddress({
          countryCode: nextCountryCode,
          country: countryName || address.country,
          geoId: "",
          city: "",
        });
        return;
      }

      onChangeAddress({
        countryCode: nextCountryCode,
        country: countryName || address.country,
      });
    },
    [address.country, address.countryCode, onChangeAddress],
  );

  const handleCityChange = useCallback(
    (geoId: string | undefined) => {
      if (!geoId) {
        onChangeAddress({ geoId: "", city: "" });
        return;
      }

      onChangeAddress({
        geoId,
        city:
          (geoId === address.geoId ? address.city : undefined) ??
          cities.find((city) => city.geoId === geoId)?.name ??
          geoId,
      });
    },
    [address.city, address.geoId, cities, onChangeAddress],
  );

  useEffect(() => {
    void fetchCities(selectedCountryCode);
  }, [fetchCities, selectedCountryCode]);

  const citySelectOptions = cities.map((city) => ({
    value: city.geoId,
    label: city.name,
  }));

  const addressSummary =
    [address.firstName, address.lastName].filter(Boolean).join(" ").trim() ||
    address.line1?.trim() ||
    [address.address1, address.address2].filter(Boolean).join(", ").trim() ||
    "";

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-none ring-1 ring-slate-900/5">
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 bg-white px-4 py-3">
        <div className="flex min-w-0 gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
            <MapPin className="size-5" aria-hidden />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-slate-900">
              Delivery address
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
              Receiver&apos;s details and location. Save the cart to persist;
              the system updates or creates the saved address automatically.
            </p>
            {addressSummary ? (
              <p className="mt-2 truncate text-sm font-medium text-slate-800">
                {addressSummary}
              </p>
            ) : null}
          </div>
        </div>
        <button
          type="button"
          className="mt-0.5 shrink-0 cursor-pointer rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          aria-expanded={showAddressFields}
          aria-controls="lead-recipient-address-fields"
          onClick={() => setShowAddressFields((value) => !value)}
        >
          {showAddressFields ? (
            <ChevronUp className="size-5" aria-hidden />
          ) : (
            <ChevronDown className="size-5" aria-hidden />
          )}
        </button>
      </div>

      {showAddressFields ? (
        <div
          id="lead-recipient-address-fields"
          className="space-y-4 bg-white px-4 py-3"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="min-w-0">
              <label
                className="mb-1.5 block text-xs font-medium text-slate-600"
                htmlFor="lead-recv-fn"
              >
                First name<span className="text-red-500">*</span>
              </label>
              <input
                id="lead-recv-fn"
                className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-none outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                value={address.firstName ?? ""}
                onChange={(e) => onChangeAddress({ firstName: e.target.value })}
                autoComplete="given-name"
              />
            </div>
            <div className="min-w-0">
              <label
                className="mb-1.5 block text-xs font-medium text-slate-600"
                htmlFor="lead-recv-ln"
              >
                Last name<span className="text-red-500">*</span>
              </label>
              <input
                id="lead-recv-ln"
                className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-none outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                value={address.lastName ?? ""}
                onChange={(e) => onChangeAddress({ lastName: e.target.value })}
                autoComplete="family-name"
              />
            </div>
            <div className="min-w-0">
              <label
                className="mb-1.5 block text-xs font-medium text-slate-600"
                htmlFor="lead-recv-phone"
              >
                Phone<span className="text-red-500">*</span>
              </label>
              <div className="flex min-w-0 gap-2">
                <DialCodeCreatable
                  id="lead-recv-dial"
                  value={address.dialCode ?? "+974"}
                  onChange={(dial) => onChangeAddress({ dialCode: dial })}
                />
                <input
                  id="lead-recv-phone"
                  type="tel"
                  inputMode="numeric"
                  className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-none outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 flex-1"
                  value={address.phone ?? address.contactPhone ?? ""}
                  onChange={(e) =>
                    onChangeAddress({
                      phone: e.target.value,
                      contactPhone: e.target.value,
                    })
                  }
                  autoComplete="tel-national"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="min-w-0">
              <label
                className="mb-1.5 block text-xs font-medium text-slate-600"
                htmlFor="lead-recv-country"
              >
                Country<span className="text-red-500">*</span>
              </label>
              <Selector
                options={COUNTRY_SELECT_OPTIONS}
                value={selectedCountryCode}
                onChange={handleCountryChange}
                placeholder="Select country"
                isClearable={false}
                className="w-full min-w-0"
              />
            </div>
            <div className="min-w-0">
              <label
                className="mb-1.5 block text-xs font-medium text-slate-600"
                htmlFor="lead-recv-city"
              >
                City<span className="text-red-500">*</span>
              </label>
              <div id="lead-recv-city" className="w-full min-w-0">
                <Selector
                  options={citySelectOptions}
                  value={address.geoId?.trim() || undefined}
                  onChange={handleCityChange}
                  placeholder={
                    loadingCities
                      ? "Loading cities…"
                      : citiesLoadError
                        ? "Cities unavailable"
                        : "Select city"
                  }
                  isDisabled={loadingCities || !!citiesLoadError}
                  isClearable
                  className="w-full min-w-0"
                />
              </div>
              {citiesLoadError ? (
                <p className="mt-1.5 text-xs text-red-600">{citiesLoadError}</p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                className="mb-1.5 block text-xs font-medium text-slate-600"
                htmlFor="lead-recv-a1"
              >
                Apt &amp; floor / villa no.
                <span className="text-red-500">*</span>
              </label>
              <input
                id="lead-recv-a1"
                className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-none outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                value={address.address1 ?? ""}
                onChange={(e) => onChangeAddress({ address1: e.target.value })}
              />
            </div>
            <div>
              <label
                className="mb-1.5 block text-xs font-medium text-slate-600"
                htmlFor="lead-recv-a2"
              >
                Building / cluster name<span className="text-red-500">*</span>
              </label>
              <input
                id="lead-recv-a2"
                className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-none outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                value={address.address2 ?? ""}
                onChange={(e) => onChangeAddress({ address2: e.target.value })}
              />
            </div>
            <div>
              <label
                className="mb-1.5 block text-xs font-medium text-slate-600"
                htmlFor="lead-recv-a3"
              >
                Floor
              </label>
              <input
                id="lead-recv-a3"
                className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-none outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                value={address.address3 ?? ""}
                onChange={(e) => onChangeAddress({ address3: e.target.value })}
              />
            </div>
            <div>
              <label
                className="mb-1.5 block text-xs font-medium text-slate-600"
                htmlFor="lead-recv-a4"
              >
                Directions to reach
              </label>
              <input
                id="lead-recv-a4"
                type="text"
                className="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-none outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                value={address.address4 ?? ""}
                onChange={(e) => onChangeAddress({ address4: e.target.value })}
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};
