import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Calendar as CalendarIcon, Moon, Sun, Sunrise, X } from "lucide-react";
import { Calendar } from "../../../../components/Calendar";
import { get, post } from "../../../../service/networkHandler";
import { formatDate } from "../../../../utils/shared";
import { ORDER_BASE_URL } from "../../../../service/endpoints";
import {
  DEFAULT_TIME_GROUP_ICON_CONFIG,
  TIME_GROUP_ICON_CONFIG,
} from "../static";
import {
  getFirstAvailableSlotId,
  getInitialDeliverySelection,
  getIsoDateFromTimestamp,
  getMaxSelectableDate,
  getMinSelectableDate,
  isIsoInSelectableRange,
  QUICK_DATE_COUNT,
} from "../utils";
import type {
  ApiResponse,
  AvailableDatesResponse,
  AvailableTimeSlotsResponse,
  CartResponse,
  DateListEntry,
  DeliveryPreferenceModalProps,
  ScheduledSlotRow,
  ServiceabilityPayload,
} from "../type";

const getTimeGroupIcon = (title: string, timeOfDayId?: string) => {
  const timeGroupLabel = `${timeOfDayId ?? ""} ${title}`.toUpperCase();
  const config =
    TIME_GROUP_ICON_CONFIG.find(({ keywords }) =>
      keywords.some((keyword) => timeGroupLabel.includes(keyword)),
    ) ?? DEFAULT_TIME_GROUP_ICON_CONFIG;
  const Icon =
    config.icon === "moon" ? Moon : config.icon === "sunrise" ? Sunrise : Sun;

  return <Icon className={config.className} aria-hidden />;
};

export const DeliveryPreferenceModal = ({
  open,
  onClose,
  userId,
  geoId,
  group,
  onSaved,
}: DeliveryPreferenceModalProps) => {
  const groupKey = group?.groupKey ?? "";
  const [availableDates, setAvailableDates] = useState<DateListEntry[]>([]);
  const [datesServiceable, setDatesServiceable] = useState(true);
  const [datesNotServiceableReason, setDatesNotServiceableReason] = useState<
    string | null
  >(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [availableTimeSlots, setAvailableTimeSlots] =
    useState<AvailableTimeSlotsResponse | null>(null);
  const [selectedShipmentMethodId, setSelectedShipmentMethodId] =
    useState<string>("");
  const [selectedTimeSlotId, setSelectedTimeSlotId] = useState<string | null>(
    null,
  );
  const [loadingDates, setLoadingDates] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDates = useCallback(async () => {
    if (!groupKey || !geoId) return;
    setLoadingDates(true);
    setError(null);
    try {
      const encodedGroupKey = encodeURIComponent(groupKey);
      const availableDatesResult = await get<
        ApiResponse<AvailableDatesResponse>
      >(
        `${ORDER_BASE_URL}/abandoned-carts/groups/${encodedGroupKey}/available-dates`,
        {
          params: { geoId },
        },
      );
      if (!availableDatesResult.success || availableDatesResult.data == null) {
        throw new Error(
          availableDatesResult.message || "Available dates failed",
        );
      }
      const availableDatesResponse = availableDatesResult.data;
      setDatesServiceable(availableDatesResponse.serviceable);
      setDatesNotServiceableReason(
        availableDatesResponse.notServiceableReason ?? null,
      );
      setAvailableDates(availableDatesResponse.dates);

      const isGroupDateInAvailableDates = (date: string) =>
        availableDatesResponse.dates.some(
          (availableDate) => availableDate.date === date,
        );
      const groupDeliveryDate = group?.estimatedDeliveryDate ?? null;

      const selectedDeliveryDate =
        groupDeliveryDate &&
        (isGroupDateInAvailableDates(groupDeliveryDate) ||
          isIsoInSelectableRange(groupDeliveryDate))
          ? groupDeliveryDate
          : (availableDatesResponse.dates[0]?.date ?? "");

      setSelectedDate(selectedDeliveryDate);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Could not load dates");
      setAvailableDates([]);
      setDatesServiceable(false);
    } finally {
      setLoadingDates(false);
    }
  }, [groupKey, geoId, group?.estimatedDeliveryDate]);

  const fetchSlots = useCallback(async () => {
    if (!groupKey || !geoId || !selectedDate) {
      setAvailableTimeSlots(null);
      return;
    }
    if (!isIsoInSelectableRange(selectedDate)) {
      setAvailableTimeSlots(null);
      return;
    }
    setLoadingSlots(true);
    setAvailableTimeSlots(null);
    setError(null);
    try {
      const encodedGroupKey = encodeURIComponent(groupKey);
      const selectedDateApiKey =
        availableDates.find((row) => row.date === selectedDate)?.dateKey ??
        selectedDate.split("-").reverse().join("-");
      const availableTimeSlotsResult = await get<
        ApiResponse<AvailableTimeSlotsResponse>
      >(
        `${ORDER_BASE_URL}/abandoned-carts/groups/${encodedGroupKey}/available-time-slots`,
        {
          params: { geoId, deliveryDate: selectedDateApiKey },
        },
      );
      if (
        !availableTimeSlotsResult.success ||
        availableTimeSlotsResult.data == null
      ) {
        throw new Error(
          availableTimeSlotsResult.message || "Available time slots failed",
        );
      }
      const availableTimeSlotsResponse = availableTimeSlotsResult.data;
      setAvailableTimeSlots(availableTimeSlotsResponse);
      const { shipmentMethodId, timeSlotId } = getInitialDeliverySelection(
        group,
        availableTimeSlotsResponse,
      );
      setSelectedShipmentMethodId(shipmentMethodId);
      setSelectedTimeSlotId(timeSlotId);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Could not load time slots");
      setAvailableTimeSlots(null);
    } finally {
      setLoadingSlots(false);
    }
  }, [groupKey, geoId, selectedDate, availableDates, group]);

  const handleSave = async () => {
    if (
      !groupKey ||
      !selectedDate ||
      !selectedTimeSlotId ||
      !availableTimeSlots
    )
      return;

    const deliveryMethod = availableTimeSlots.scheduledSlots.find(
      (method) => method.shipmentMethodId === selectedShipmentMethodId,
    );
    if (!deliveryMethod) return;

    let selectedSlot: ScheduledSlotRow | undefined;
    for (const timeGroup of deliveryMethod.timeGroups) {
      selectedSlot = timeGroup.slots.find(
        (slot) => slot.timeSlotId === selectedTimeSlotId,
      );
      if (selectedSlot) break;
    }
    if (!selectedSlot) return;

    const displayParts = [selectedSlot.displayText];
    if (selectedSlot.costDisplay) displayParts.push(selectedSlot.costDisplay);

    const serviceability: ServiceabilityPayload = {
      deliveryDate: selectedDate,
      shipmentMethodId: deliveryMethod.shipmentMethodId,
      timeSlotId: selectedSlot.timeSlotId,
      timeSlotDisplay: displayParts.join(" · "),
      vendorId: deliveryMethod.vendorId ?? group?.vendorId ?? undefined,
      shipmentMethodName: deliveryMethod.shipmentMethodName,
      leadTimeMins: null,
    };

    setSaving(true);
    setError(null);
    try {
      const saveDeliveryPreferenceResult = await post<
        ApiResponse<CartResponse>
      >(`${ORDER_BASE_URL}/abandoned-carts/line-items`, {
        userId,
        groupKey,
        geoId,
        serviceability,
      });
      if (
        !saveDeliveryPreferenceResult.success ||
        saveDeliveryPreferenceResult.data == null
      ) {
        throw new Error(
          saveDeliveryPreferenceResult.message ||
            "Save delivery preference failed",
        );
      }
      onSaved(saveDeliveryPreferenceResult.data);
      onClose();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    if (!open || !groupKey) return;
    void fetchDates();
  }, [open, groupKey, fetchDates]);

  useEffect(() => {
    if (!open || !selectedDate) return;
    void fetchSlots();
  }, [open, selectedDate, fetchSlots]);

  const quickDates = useMemo(
    () => availableDates.slice(0, QUICK_DATE_COUNT),
    [availableDates],
  );

  const selectedDateInQuickList = useMemo(
    () => quickDates.some((quickDate) => quickDate.date === selectedDate),
    [quickDates, selectedDate],
  );

  const selectedDeliveryMethod = availableTimeSlots?.scheduledSlots.find(
    (deliveryMethod) =>
      deliveryMethod.shipmentMethodId === selectedShipmentMethodId,
  );

  const minSelectableDate = getMinSelectableDate();
  const maxSelectableDate = getMaxSelectableDate();

  const showAvailableDates = !loadingDates && availableDates.length > 0;

  const hasDeliverySlots =
    availableTimeSlots &&
    !loadingSlots &&
    availableTimeSlots.scheduledSlots.some((method) =>
      method.timeGroups.some((timeGroup) => timeGroup.slots.length > 0),
    );

  const selectedCalendarDateMs = selectedDate
    ? new Date(`${selectedDate}T00:00:00`).getTime()
    : null;
  if (!open || !group) return null;

  const modal = (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-delivery-modal-title"
    >
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/10">
        <div className="flex items-start justify-between border-b border-slate-100 px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
              <CalendarIcon className="size-4" aria-hidden />
            </span>
            <h2
              id="lead-delivery-modal-title"
              className="text-lg font-semibold text-slate-900"
            >
              Delivery preference
            </h2>
          </div>
          <button
            type="button"
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close"
            onClick={onClose}
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3 sm:px-6 sm:py-4">
          {error ? (
            <p className="mb-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-800">
              {error}
            </p>
          ) : null}

          {!datesServiceable && datesNotServiceableReason ? (
            <p className="mb-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
              {datesNotServiceableReason}
            </p>
          ) : null}

          <div className="grid gap-6 lg:grid-cols-[12rem,1fr]">
            <div className="min-w-0">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Date
              </h3>
              {loadingDates ? (
                <p className="text-sm text-slate-500">Loading dates…</p>
              ) : !showAvailableDates ? (
                <p className="text-sm text-slate-500">
                  {datesServiceable
                    ? "No available dates for this address."
                    : "No dates to show."}
                </p>
              ) : (
                <>
                  <ul className="space-y-0 border-l-2 border-slate-100 pl-0">
                    {quickDates.map((row) => {
                      const isSelectedQuickDate =
                        row.date === selectedDate && selectedDateInQuickList;
                      return (
                        <li key={row.date}>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedDate(row.date);
                            }}
                            className={`relative w-full cursor-pointer rounded-r-lg py-2.5 pl-4 pr-2 text-left text-sm transition ${
                              isSelectedQuickDate
                                ? "border-l-2 border-blue-600 bg-blue-50/80 font-semibold text-blue-950"
                                : "border-l-2 border-transparent pl-4 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                            }`}
                          >
                            <div className="leading-tight">
                              {formatDate(row.date)}
                              {row.recommended ? (
                                <span className="ml-1.5 text-[10px] font-semibold uppercase tracking-wide text-blue-600">
                                  · Best
                                </span>
                              ) : null}
                            </div>
                            {row.dayName ? (
                              <div className="text-xs font-normal text-slate-500">
                                {row.dayName}
                              </div>
                            ) : null}
                          </button>
                        </li>
                      );
                    })}
                    <li>
                      <div
                        className={`relative rounded-r-lg border-l-2 py-2.5 pl-4 pr-2 text-left text-sm transition ${
                          selectedDate && !selectedDateInQuickList
                            ? "border-blue-600 bg-blue-50/80 font-semibold text-blue-950"
                            : "border-transparent text-slate-600"
                        }`}
                      >
                        <div className="mb-2 leading-tight">Select a date</div>
                        <Calendar
                          mode="single"
                          value={selectedCalendarDateMs}
                          onChange={(dateMs) => {
                            if (dateMs == null) return;
                            setSelectedDate(getIsoDateFromTimestamp(dateMs));
                          }}
                          minDate={minSelectableDate}
                          maxDate={maxSelectableDate}
                          format="DD-MM-YYYY"
                          placeholder="Select date"
                          hideLeadingIcon
                          editable={false}
                          inputVariant="embed"
                        />
                        <div className="mt-1 text-xs font-normal text-slate-500">
                          More dates (2 months)
                        </div>
                      </div>
                    </li>
                  </ul>
                </>
              )}
            </div>

            <div className="min-w-0">
              {availableTimeSlots?.currency ? (
                <p className="mb-2 text-xs text-slate-500">
                  Prices shown in{" "}
                  <span className="font-semibold text-slate-700">
                    {availableTimeSlots.currency}
                  </span>
                </p>
              ) : null}

              {loadingSlots && selectedDate ? (
                <p className="text-sm text-slate-500">Loading time slots…</p>
              ) : null}

              {availableTimeSlots &&
              !loadingSlots &&
              !availableTimeSlots.serviceable ? (
                <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
                  {availableTimeSlots.notServiceableReason ??
                    "This date is not serviceable for the selected location."}
                </p>
              ) : null}

              {availableTimeSlots &&
              !loadingSlots &&
              availableTimeSlots.serviceable &&
              !hasDeliverySlots ? (
                <p className="text-sm text-slate-500">
                  No delivery options for this date.
                </p>
              ) : null}

              {availableTimeSlots &&
              availableTimeSlots.serviceable &&
              hasDeliverySlots ? (
                <div className="space-y-6">
                  {availableTimeSlots.scheduledSlots.length > 0 ? (
                    <div>
                      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Delivery method
                      </h3>
                      <div className="mb-4 flex flex-wrap gap-2">
                        {availableTimeSlots.scheduledSlots.map(
                          (deliveryMethod) => {
                            const isSelectedDeliveryMethod =
                              selectedShipmentMethodId ===
                              deliveryMethod.shipmentMethodId;
                            return (
                              <button
                                key={deliveryMethod.shipmentMethodId}
                                type="button"
                                onClick={() => {
                                  setSelectedShipmentMethodId(
                                    deliveryMethod.shipmentMethodId,
                                  );
                                  setSelectedTimeSlotId(
                                    getFirstAvailableSlotId(deliveryMethod),
                                  );
                                }}
                                className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
                                  isSelectedDeliveryMethod
                                    ? "border-blue-600 bg-blue-50 text-blue-900"
                                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                                }`}
                              >
                                {deliveryMethod.shipmentMethodName}
                              </button>
                            );
                          },
                        )}
                      </div>

                      {selectedDeliveryMethod ? (
                        <div className="space-y-5">
                          {selectedDeliveryMethod.timeGroups.map(
                            (timeGroup) => (
                              <div
                                key={`${selectedDeliveryMethod.shipmentMethodId}-${timeGroup.title}`}
                              >
                                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
                                  {getTimeGroupIcon(
                                    timeGroup.title,
                                    timeGroup.timeOfDayId,
                                  )}
                                  {timeGroup.title}
                                </div>
                                {timeGroup.slots.length === 0 ? (
                                  <p className="text-xs text-slate-500">
                                    No slots in this window.
                                  </p>
                                ) : (
                                  <ul className="grid gap-2 sm:grid-cols-2">
                                    {timeGroup.slots.map((slot) => {
                                      const isSelectedTimeSlot =
                                        selectedTimeSlotId === slot.timeSlotId;
                                      const disabled = !slot.available;
                                      return (
                                        <li
                                          key={`${selectedDeliveryMethod.shipmentMethodId}-${slot.timeSlotId}`}
                                        >
                                          <button
                                            type="button"
                                            disabled={disabled}
                                            onClick={() =>
                                              !disabled &&
                                              setSelectedTimeSlotId(
                                                slot.timeSlotId,
                                              )
                                            }
                                            className={`w-full rounded-xl border px-3 py-3 text-left text-sm transition ${
                                              disabled
                                                ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400"
                                                : isSelectedTimeSlot
                                                  ? "cursor-pointer border-blue-600 bg-blue-50/90 font-medium text-blue-950"
                                                  : "cursor-pointer border-slate-200 bg-white hover:border-slate-300"
                                            }`}
                                          >
                                            <div className="font-semibold text-current">
                                              {slot.displayText}
                                            </div>
                                            {slot.costDisplay ? (
                                              <div className="mt-1 text-xs opacity-90">
                                                {slot.costDisplay}
                                              </div>
                                            ) : null}
                                            {disabled && slot.blockReason ? (
                                              <div className="mt-1 text-xs text-rose-600">
                                                {slot.blockReason}
                                              </div>
                                            ) : null}
                                          </button>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                )}
                              </div>
                            ),
                          )}
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 p-4">
          <button
            type="button"
            className="w-full cursor-pointer rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={
              saving ||
              !selectedDate ||
              !selectedTimeSlotId ||
              loadingSlots ||
              !hasDeliverySlots
            }
            onClick={() => void handleSave()}
          >
            {saving ? "Saving…" : "Save delivery preference"}
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
};
