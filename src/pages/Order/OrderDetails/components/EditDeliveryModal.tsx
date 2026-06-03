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
import { Calendar } from "../../../../components/Calendar";
import { get } from "../../../../service/networkHandler";
import { ORDER_BASE_URL } from "../../../../service/endpoints";
import {
  deliveryDateToIsoDate,
  isoDateToDdMmYyyy,
  isoDateToLocalDayMs,
  localDayMsToIso,
} from "../../../../utils/date";
import type {
  AvailableTimeSlotsApiResponse,
  AvailableTimeSlotsData,
  EditDeliveryModalProps,
  OrderEditRequest,
  OrderGroupResponse,
} from "../type";
import { withUpdatedInternalNote } from "./InternalNoteCard";
import { InternalNoteFormSection } from "./InternalNoteFormSection";

const buildDeliveryUpdatePayload = (
  dateIso: string,
  slotId: string | null,
  availableSlotsData: AvailableTimeSlotsData | null,
  order: OrderGroupResponse,
): OrderEditRequest["delivery"] | null => {
  if (
    !dateIso.trim() ||
    !slotId?.trim() ||
    !availableSlotsData?.scheduledSlots?.length
  ) {
    return null;
  }
  const sid = slotId.trim();
  for (const deliveryMethod of availableSlotsData.scheduledSlots) {
    for (const timeGroup of deliveryMethod.timeGroups) {
      const slot = timeGroup.slots.find(
        (currentSlot) => currentSlot.timeSlotId === sid,
      );
      if (slot) {
        const vendorId =
          deliveryMethod.vendorId?.trim() || order.vendorId?.trim() || "";
        return {
          date: dateIso.trim(),
          slotId: sid,
          slotDisplay: slot.displayText,
          shipmentMethodId: deliveryMethod.shipmentMethodId,
          shipmentMethodName: deliveryMethod.shipmentMethodName,
          vendorId,
        };
      }
    }
  }
  return null;
};

const findFirstAvailableSlotId = (
  data: AvailableTimeSlotsData,
): string | null => {
  for (const deliveryMethod of data.scheduledSlots) {
    for (const timeGroup of deliveryMethod.timeGroups) {
      const slot = timeGroup.slots.find((currentSlot) => currentSlot.available);
      if (slot) return slot.timeSlotId;
    }
  }
  return null;
};

export const EditDeliveryModal = ({
  isOpen,
  onClose,
  order,
  saving,
  onSave,
}: EditDeliveryModalProps) => {
  const [selectedDeliveryDate, setSelectedDeliveryDate] = useState("");
  const [availableSlotsData, setAvailableSlotsData] =
    useState<AvailableTimeSlotsData | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotsErrorMessage, setSlotsErrorMessage] = useState<string | null>(
    null,
  );
  const [selectedMethodIndex, setSelectedMethodIndex] = useState(0);
  const [selectedTimeSlotId, setSelectedTimeSlotId] = useState<string | null>(
    null,
  );
  const [internalNote, setInternalNote] = useState("");

  const internalNoteInitialRef = useRef("");
  const formId = useId();

  const handleDeliveryDateChange = useCallback((iso: string) => {
    setSelectedDeliveryDate(iso);
    setSelectedTimeSlotId(null);
  }, []);

  const handleSaveDelivery = async (e: React.FormEvent) => {
    e.preventDefault();
    const deliveryUpdatePayload = buildDeliveryUpdatePayload(
      selectedDeliveryDate,
      selectedTimeSlotId,
      availableSlotsData,
      order,
    );
    if (!deliveryUpdatePayload) return;
    await onSave(
      withUpdatedInternalNote(
        { delivery: deliveryUpdatePayload },
        internalNote,
        internalNoteInitialRef.current,
      ),
    );
  };

  const fetchTimeSlots = useCallback(
    async (deliveryDate: string) => {
      setLoadingSlots(true);
      setSlotsErrorMessage(null);
      try {
        const deliveryDateParam = isoDateToDdMmYyyy(deliveryDate);
        if (!deliveryDateParam) {
          throw new Error("Invalid delivery date");
        }
        const response = await get<AvailableTimeSlotsApiResponse>(
          `${ORDER_BASE_URL}/${order.orderId}/available-time-slots`,
          { params: { deliveryDate: deliveryDateParam } },
        );
        if (!response.success || response.data == null) {
          setSlotsErrorMessage(
            response.message?.trim() ||
              response.errorCode?.trim() ||
              "Could not load time slots",
          );
          setAvailableSlotsData(null);
          return;
        }
        setAvailableSlotsData(response.data);
        setSelectedMethodIndex(0);
        setSelectedTimeSlotId(findFirstAvailableSlotId(response.data));
      } catch (e: unknown) {
        setSlotsErrorMessage(
          e instanceof Error ? e.message : "Failed to load slots",
        );
        setAvailableSlotsData(null);
        setSelectedTimeSlotId(null);
      } finally {
        setLoadingSlots(false);
      }
    },
    [order.orderId],
  );

  useEffect(() => {
    if (!isOpen) return;
    const iso = deliveryDateToIsoDate(order.deliveryDate);
    if (iso) {
      setSelectedDeliveryDate(iso);
    } else {
      const today = new Date();
      setSelectedDeliveryDate(
        `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`,
      );
    }
    setAvailableSlotsData(null);
    setSlotsErrorMessage(null);
    setSelectedMethodIndex(0);
    setSelectedTimeSlotId(null);
  }, [isOpen, order.deliveryDate]);

  useEffect(() => {
    if (!isOpen) return;
    const initialNote = order.internalNote?.trim() ?? "";
    internalNoteInitialRef.current = initialNote;
    setInternalNote(initialNote);
  }, [isOpen, order]);

  useEffect(() => {
    if (!isOpen || !selectedDeliveryDate) return;
    void fetchTimeSlots(selectedDeliveryDate);
  }, [isOpen, selectedDeliveryDate, fetchTimeSlots]);

  const minDeliveryDate = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today;
  }, []);

  const selectedDeliveryDayMs = useMemo(() => {
    if (!selectedDeliveryDate) return null;
    return isoDateToLocalDayMs(selectedDeliveryDate);
  }, [selectedDeliveryDate]);

  const deliveryMethods = availableSlotsData?.scheduledSlots ?? [];
  const selectedDeliveryMethod = deliveryMethods[selectedMethodIndex];
  const isDeliveryServiceable = availableSlotsData?.serviceable !== false;

  const deliveryUpdatePayload = useMemo(
    () =>
      buildDeliveryUpdatePayload(
        selectedDeliveryDate,
        selectedTimeSlotId,
        availableSlotsData,
        order,
      ),
    [selectedDeliveryDate, selectedTimeSlotId, availableSlotsData, order],
  );

  const canSaveDelivery =
    Boolean(deliveryUpdatePayload) && isDeliveryServiceable && !loadingSlots;

  return (
    <Popup
      isOpen={isOpen}
      onClose={onClose}
      title="Edit delivery"
      size="xlarge"
      footer={
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={saving}
            className="min-w-[6.5rem] shrink-0"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form={formId}
            variant="primary"
            disabled={saving || !canSaveDelivery}
            className="min-w-[6.5rem] shrink-0"
          >
            {saving ? "Saving…" : "Save"}
          </Button>
        </div>
      }
    >
      <form
        id={formId}
        onSubmit={handleSaveDelivery}
        className="space-y-5 pr-1"
      >
        <p className="text-sm text-gray-600">
          Choose a delivery date and time slot. Updates apply to all order
          items.
        </p>

        <div>
          <p className="mb-2 text-sm font-semibold text-gray-700">
            Delivery date
          </p>
          <Calendar
            mode="single"
            value={selectedDeliveryDayMs}
            minDate={minDeliveryDate}
            placeholder="Choose delivery date"
            onChange={(ms) => {
              if (ms == null) return;
              handleDeliveryDateChange(localDayMsToIso(ms));
            }}
          />
        </div>

        <div className="border-t border-gray-100 pt-4">
          <p className="mb-2 text-sm font-semibold text-gray-700">Time slots</p>
          {loadingSlots && (
            <p className="text-sm text-gray-500">Loading available slots…</p>
          )}
          {slotsErrorMessage && !loadingSlots && (
            <p className="text-sm text-red-600">{slotsErrorMessage}</p>
          )}
          {!loadingSlots &&
            !slotsErrorMessage &&
            availableSlotsData &&
            !isDeliveryServiceable && (
              <p className="text-sm text-amber-700">
                This date is not serviceable for delivery.
              </p>
            )}
          {!loadingSlots &&
            !slotsErrorMessage &&
            availableSlotsData &&
            isDeliveryServiceable &&
            deliveryMethods.length === 0 && (
              <p className="text-sm text-gray-500">
                No delivery methods for this date.
              </p>
            )}
          {!loadingSlots &&
            !slotsErrorMessage &&
            isDeliveryServiceable &&
            deliveryMethods.length > 0 && (
              <>
                <div className="mb-3 flex flex-wrap gap-2">
                  {deliveryMethods.map((deliveryMethod, methodIndex) => (
                    <button
                      key={deliveryMethod.shipmentMethodId}
                      type="button"
                      onClick={() => {
                        setSelectedMethodIndex(methodIndex);
                        const currentSelectedSlotId = selectedTimeSlotId;
                        const isSlotInSelectedMethod = (slotId: string) =>
                          deliveryMethod.timeGroups.some((timeGroup) =>
                            timeGroup.slots.some(
                              (slot) =>
                                slot.timeSlotId === slotId && slot.available,
                            ),
                          );
                        if (
                          currentSelectedSlotId &&
                          isSlotInSelectedMethod(currentSelectedSlotId)
                        ) {
                          return;
                        }
                        let firstAvailableSlot: string | null = null;
                        for (const timeGroup of deliveryMethod.timeGroups) {
                          const slot = timeGroup.slots.find(
                            (currentSlot) => currentSlot.available,
                          );
                          if (slot) {
                            firstAvailableSlot = slot.timeSlotId;
                            break;
                          }
                        }
                        setSelectedTimeSlotId(firstAvailableSlot);
                      }}
                      className={[
                        "rounded-full border cursor-pointer px-3 py-1.5 text-sm font-medium transition-colors",
                        methodIndex === selectedMethodIndex
                          ? "border-blue-600 bg-blue-50 text-blue-800"
                          : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50",
                      ].join(" ")}
                    >
                      {deliveryMethod.shipmentMethodName}
                    </button>
                  ))}
                </div>
                {selectedDeliveryMethod && (
                  <div className="space-y-4">
                    {selectedDeliveryMethod.timeGroups.map((timeGroup) => (
                      <div key={timeGroup.timeOfDayId ?? timeGroup.title}>
                        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-500">
                          {timeGroup.title}
                        </p>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                          {timeGroup.slots.map((slot) => {
                            const isSlotDisabled = !slot.available;
                            const isSlotSelected =
                              slot.timeSlotId === selectedTimeSlotId;
                            return (
                              <button
                                key={`${timeGroup.timeOfDayId ?? timeGroup.title}-${slot.timeSlotId}`}
                                type="button"
                                disabled={isSlotDisabled}
                                onClick={() =>
                                  setSelectedTimeSlotId(slot.timeSlotId)
                                }
                                className={[
                                  "rounded-lg cursor-pointer border px-3 py-2.5 text-left text-sm transition-colors",
                                  isSlotDisabled &&
                                    "cursor-not-allowed opacity-40",
                                  !isSlotDisabled &&
                                    !isSlotSelected &&
                                    "border-gray-200 hover:border-blue-300 hover:bg-blue-50/50",
                                  isSlotSelected &&
                                    "border-blue-600 bg-blue-50 ring-1 ring-blue-600",
                                ]
                                  .filter(Boolean)
                                  .join(" ")}
                              >
                                <div className="font-medium text-gray-900">
                                  {slot.displayText}
                                </div>
                                <div className="mt-0.5 text-xs text-gray-600">
                                  {slot.costDisplay}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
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
