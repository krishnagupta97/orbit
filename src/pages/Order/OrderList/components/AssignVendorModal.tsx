import { useEffect, useId, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { Button } from "../../../../components/Button";
import { Popup } from "../../../../components/Popup";
import { Selector } from "../../../../components/Selector";
import { ORDER_BASE_URL } from "../../../../service/endpoints";
import { get } from "../../../../service/networkHandler";
import type { Partner, PartnersApiResponse } from "../../../Partner/PartnerList/type";
import type { OrderBatchVendorModalProps } from "../type";

export const AssignVendorModal = ({
  open,
  saving,
  onClose,
  orderIds,
  onSubmit,
}: OrderBatchVendorModalProps) => {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState("");
  const [selectedVendorId, setSelectedVendorId] = useState<
    string | undefined
  >();
  const formId = useId();

  useEffect(() => {
    if (!open) return;
    setSelectedVendorId(undefined);
    setListError("");
    setPartners([]);
    setListLoading(true);
    void (async () => {
      try {
        const res = await get<PartnersApiResponse>(
          `${ORDER_BASE_URL}/partners`,
        );
        if (res.success === false || res.data == null) {
          setPartners([]);
          setListError(
            res.message?.trim() ||
              res.errorCode?.trim() ||
              "Failed to load partners",
          );
          return;
        }
        setPartners(res.data);
      } catch (e: unknown) {
        setPartners([]);
        setListError(
          e instanceof Error ? e.message : "Failed to load partners",
        );
      } finally {
        setListLoading(false);
      }
    })();
  }, [open]);

  const partnerOptions = useMemo(
    () =>
      partners.map((p) => ({
        value: p.vendorId,
        label: p.name,
      })),
    [partners],
  );

  return (
    <Popup
      isOpen={open}
      onClose={onClose}
      title="Assign vendor"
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
          const id = selectedVendorId?.trim();
          if (!id) {
            toast.warn("Select a vendor");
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
            htmlFor={`${formId}-vendor`}
          >
            Vendor
          </label>
          <div id={`${formId}-vendor`} className="w-full min-w-0">
            <Selector
              options={partnerOptions}
              value={selectedVendorId}
              onChange={(v) => setSelectedVendorId(v)}
              placeholder={
                listLoading ? "Loading partners…" : "Select a vendor"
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
