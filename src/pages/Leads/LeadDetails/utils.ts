import type {
  AvailableTimeSlotsResponse,
  DeliverySelectionState,
  ItemGroup,
} from "./type";

export const QUICK_DATE_COUNT = 3;

export const getStartOfDay = (date: Date): Date => {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  return startOfDay;
};

export const getMaxSelectableDate = (): Date => {
  const today = getStartOfDay(new Date());
  const maxDate = new Date(today);
  maxDate.setMonth(maxDate.getMonth() + 2);
  return getStartOfDay(maxDate);
};

export const getMinSelectableDate = (): Date => getStartOfDay(new Date());

export const isIsoInSelectableRange = (iso: string): boolean => {
  const datePart = iso.split("T")[0] ?? "";
  const date = new Date(`${datePart}T12:00:00`);
  if (Number.isNaN(date.getTime())) return false;
  const selectedDay = getStartOfDay(date);
  return (
    selectedDay >= getMinSelectableDate() &&
    selectedDay <= getMaxSelectableDate()
  );
};

const padTwoDigits = (value: number): string =>
  value < 10 ? `0${value}` : String(value);

export const getIsoDateFromTimestamp = (dateMs: number): string => {
  const date = new Date(dateMs);
  return `${date.getFullYear()}-${padTwoDigits(date.getMonth() + 1)}-${padTwoDigits(date.getDate())}`;
};

export const getFirstAvailableSlotId = (
  deliveryMethod: AvailableTimeSlotsResponse["scheduledSlots"][number],
): string | null => {
  for (const timeGroup of deliveryMethod.timeGroups) {
    const slot = timeGroup.slots.find((currentSlot) => currentSlot.available);
    if (slot) return slot.timeSlotId;
  }
  return null;
};

export const getFirstAvailableDeliverySelection = (
  deliverySlots: AvailableTimeSlotsResponse,
): DeliverySelectionState => {
  for (const deliveryMethod of deliverySlots.scheduledSlots) {
    const timeSlotId = getFirstAvailableSlotId(deliveryMethod);
    if (timeSlotId) {
      return {
        shipmentMethodId: deliveryMethod.shipmentMethodId,
        timeSlotId,
      };
    }
  }

  return {
    shipmentMethodId: deliverySlots.scheduledSlots[0]?.shipmentMethodId ?? "",
    timeSlotId: null,
  };
};

export const getInitialDeliverySelection = (
  group: ItemGroup | null,
  deliverySlots: AvailableTimeSlotsResponse,
): DeliverySelectionState => {
  if (!group) {
    return getFirstAvailableDeliverySelection(deliverySlots);
  }

  const groupShipmentMethodId = String(group.shipmentMethodId ?? "").trim();
  const groupTimeSlotId = String(group.timeSlotId ?? "").trim();

  if (groupShipmentMethodId && groupTimeSlotId) {
    const deliveryMethod = deliverySlots.scheduledSlots.find(
      (scheduledMethod) =>
        scheduledMethod.shipmentMethodId === groupShipmentMethodId,
    );
    const slot = deliveryMethod?.timeGroups
      .flatMap((timeGroup) => timeGroup.slots)
      .find(
        (currentSlot) =>
          currentSlot.timeSlotId === groupTimeSlotId &&
          currentSlot.available,
      );
    if (deliveryMethod && slot) {
      return {
        shipmentMethodId: deliveryMethod.shipmentMethodId,
        timeSlotId: slot.timeSlotId,
      };
    }
  }

  return getFirstAvailableDeliverySelection(deliverySlots);
};
