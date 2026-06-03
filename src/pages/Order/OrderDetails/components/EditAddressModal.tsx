import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { Popup } from "../../../../components/Popup";
import { Button } from "../../../../components/Button";
import { Selector } from "../../../../components/Selector";
import { get } from "../../../../service/networkHandler";
import { CONSUMER_CORE_BASE_URL } from "../../../../service/endpoints";
import type { EditAddressModalProps, GeoCity } from "../type";
import { withUpdatedInternalNote } from "./InternalNoteCard";
import { InternalNoteFormSection } from "./InternalNoteFormSection";

const findMatchingCityGeoId = (
  cities: GeoCity[],
  initial: string,
): string | undefined => {
  const initialCity = initial.trim().toLowerCase();
  if (!initialCity) return undefined;

  const activeCities = cities.filter(
    (city) => !city.status || city.status.toLowerCase() === "active",
  );
  const cityOptions = activeCities.length > 0 ? activeCities : cities;

  return cityOptions.find(
    (city) =>
      city.geoId.toLowerCase() === initialCity ||
      city.name.trim().toLowerCase() === initialCity,
  )?.geoId;
};

export const EditAddressModal = ({
  isOpen,
  onClose,
  order,
  saving,
  onSave,
}: EditAddressModalProps) => {
  const [selectedCityGeoId, setSelectedCityGeoId] = useState<
    string | undefined
  >();
  const [cities, setCities] = useState<GeoCity[]>([]);
  const [citiesLoading, setCitiesLoading] = useState(false);
  const [citiesError, setCitiesError] = useState("");
  const [internalNote, setInternalNote] = useState("");
  const [formData, setFormData] = useState({
    address: "",
    contactPhone: "",
    firstName: "",
    lastName: "",
  });

  const internalNoteInitialRef = useRef("");
  const formId = useId();

  const cityOptions = useMemo(
    () =>
      cities.map((c) => ({
        value: c.geoId,
        label: c.name,
      })),
    [cities],
  );

  const canSubmit = Boolean(
    formData.address.trim() &&
    selectedCityGeoId?.trim() &&
    !citiesLoading &&
    !citiesError,
  );

  const fetchCities = useCallback(async (initialCity: string) => {
    setCitiesLoading(true);
    try {
      const cities = await get<GeoCity[]>(
        `${CONSUMER_CORE_BASE_URL}/geos/cities?countryCode=${encodeURIComponent("QA")}`,
        {
          skipAuth: true,
        },
      );
      setCities(cities);
      setSelectedCityGeoId(findMatchingCityGeoId(cities, initialCity));
    } catch (e: unknown) {
      setCities([]);
      setCitiesError(e instanceof Error ? e.message : "Failed to load cities");
      setSelectedCityGeoId(undefined);
    } finally {
      setCitiesLoading(false);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const address = formData.address.trim();
    const citySlug = selectedCityGeoId?.trim();
    if (!address || !citySlug) return;
    await onSave(
      withUpdatedInternalNote(
        {
          address: {
            address,
            city: citySlug,
            ...(formData.contactPhone.trim()
              ? { contactPhone: formData.contactPhone.trim() }
              : {}),
            ...(formData.firstName.trim()
              ? { firstName: formData.firstName.trim() }
              : {}),
            ...(formData.lastName.trim()
              ? { lastName: formData.lastName.trim() }
              : {}),
          },
        },
        internalNote,
        internalNoteInitialRef.current,
      ),
    );
  };

  useEffect(() => {
    if (!isOpen) return;
    setFormData({
      address: order.deliveryAddress?.formattedArea?.trim() ?? "",
      contactPhone:
        order.recipientPhone?.trim() ||
        order.deliveryAddress?.phone?.trim() ||
        "",
      firstName: order.deliveryAddress?.first_name?.trim() ?? "",
      lastName: order.deliveryAddress?.last_name?.trim() ?? "",
    });
    const initialNote = order.internalNote?.trim() ?? "";
    internalNoteInitialRef.current = initialNote;
    setInternalNote(initialNote);
  }, [isOpen, order]);

  useEffect(() => {
    if (!isOpen) return;
    setCities([]);
    setCitiesError("");
    setSelectedCityGeoId(undefined);
    void fetchCities(order?.city || "");
  }, [isOpen, order, fetchCities]);

  return (
    <Popup
      isOpen={isOpen}
      onClose={onClose}
      title="Edit shipping address"
      size="large"
      footer={
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form={formId}
            variant="primary"
            disabled={saving || !canSubmit}
          >
            {saving ? "Saving…" : "Save"}
          </Button>
        </div>
      }
    >
      <form id={formId} onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              First name
            </label>
            <input
              type="text"
              value={formData.firstName}
              onChange={(e) =>
                setFormData((previousFormData) => ({
                  ...previousFormData,
                  firstName: e.target.value,
                }))
              }
              placeholder="Recipient first name"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Last name
            </label>
            <input
              type="text"
              value={formData.lastName}
              onChange={(e) =>
                setFormData((previousFormData) => ({
                  ...previousFormData,
                  lastName: e.target.value,
                }))
              }
              placeholder="Recipient last name"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Contact phone
          </label>
          <input
            type="text"
            value={formData.contactPhone}
            onChange={(e) =>
              setFormData((previousFormData) => ({
                ...previousFormData,
                contactPhone: e.target.value,
              }))
            }
            placeholder="Include country code, e.g. +1 415 555 0100"
            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label
            className="block text-sm font-semibold text-gray-700 mb-1.5"
            htmlFor={`${formId}-city`}
          >
            City <span className="text-red-500">*</span>
          </label>
          <div id={`${formId}-city`} className="w-full min-w-0">
            <Selector
              options={cityOptions}
              value={selectedCityGeoId}
              onChange={(v) => setSelectedCityGeoId(v)}
              placeholder={
                citiesLoading
                  ? "Loading cities…"
                  : citiesError
                    ? "Cities unavailable"
                    : "Select city"
              }
              isDisabled={saving || citiesLoading || !!citiesError}
              isClearable
              className="w-full"
            />
          </div>
          {citiesError ? (
            <p className="mt-2 text-sm text-red-600">{citiesError}</p>
          ) : null}
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Full address <span className="text-red-500">*</span>
          </label>
          <textarea
            value={formData.address}
            onChange={(e) =>
              setFormData((previousFormData) => ({
                ...previousFormData,
                address: e.target.value,
              }))
            }
            rows={3}
            required
            placeholder="Street, building, floor, landmark, postal code…"
            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <InternalNoteFormSection
          value={internalNote}
          onChange={setInternalNote}
          disabled={saving}
        />
      </form>
    </Popup>
  );
};
