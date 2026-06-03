import { useEffect, useId, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { Button } from "../../../../components/Button";
import { Popup } from "../../../../components/Popup";
import { Selector } from "../../../../components/Selector";
import { ORDER_PARTNER_BASE_URL } from "../../../../service/endpoints";
import { get } from "../../../../service/networkHandler";
import type {
  OrderBatchDriverModalProps,
  PartnerOrdersDriver,
  PartnerOrdersDriversApiResponse,
} from "../type";

export const AssignDriverModal = ({
  open,
  saving,
  onClose,
  orderIds,
  onSubmit,
}: OrderBatchDriverModalProps) => {
  const [drivers, setDrivers] = useState<PartnerOrdersDriver[]>([]);
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState("");
  const [selectedDriverId, setSelectedDriverId] = useState<
    string | undefined
  >();
  const formId = useId();

  useEffect(() => {
    if (!open) return;
    setSelectedDriverId(undefined);
    setListError("");
    setDrivers([]);
    setListLoading(true);
    void (async () => {
      try {
        const res = await get<PartnerOrdersDriversApiResponse>(
          `${ORDER_PARTNER_BASE_URL}/drivers`,
        );
        if (res.success === false || res.data == null) {
          setDrivers([]);
          setListError(
            res.message?.trim() ||
              res.errorCode?.trim() ||
              "Failed to load drivers",
          );
          return;
        }
        setDrivers(res.data);
      } catch (e: unknown) {
        setDrivers([]);
        setListError(
          e instanceof Error ? e.message : "Failed to load drivers",
        );
      } finally {
        setListLoading(false);
      }
    })();
  }, [open]);

  const driverOptions = useMemo(
    () =>
      drivers.map((d) => ({
        value: d.driverId,
        label: d.name,
      })),
    [drivers],
  );

  return (
    <Popup
      isOpen={open}
      onClose={onClose}
      title="Allocate driver"
      size="medium"
      footer={
        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form={formId}
            variant="primary"
            disabled={saving || listLoading || !!listError}
          >
            {saving ? "Saving…" : "Apply"}
          </Button>
        </div>
      }
    >
      <form
        id={formId}
        className="space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const id = selectedDriverId?.trim();
          if (!id) {
            toast.warn("Select a driver");
            return;
          }
          await onSubmit(id);
          onClose();
        }}
      >
        <p className="text-sm text-gray-600">
          Applying to {orderIds.length} order(s).
        </p>
        <div>
          <label
            className="mb-1 block text-sm font-semibold text-gray-700"
            htmlFor={`${formId}-driver`}
          >
            Driver
          </label>
          <div id={`${formId}-driver`} className="w-full min-w-0">
            <Selector
              options={driverOptions}
              value={selectedDriverId}
              onChange={(v) => setSelectedDriverId(v)}
              placeholder={
                listLoading ? "Loading drivers…" : "Select a driver"
              }
              isDisabled={saving || listLoading || !!listError}
              isClearable
              className="w-full"
            />
          </div>
          {listError ? (
            <p className="mt-2 text-sm text-red-600">{listError}</p>
          ) : null}
        </div>
      </form>
    </Popup>
  );
};
