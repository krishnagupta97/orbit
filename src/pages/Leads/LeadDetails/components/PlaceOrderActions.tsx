import { Button } from "../../../../components/Button";
import type { PlaceOrderActionsProps } from "../type";

export const PlaceOrderActions = ({
  saving,
  submittingPaymentMethod,
  onSave,
  onShowPlaceOrderConfirm,
}: PlaceOrderActionsProps) => (
  <div className="flex flex-col gap-3">
    <Button
      className="w-full"
      size="md"
      variant="primary"
      disabled={saving}
      onClick={onSave}
    >
      {saving ? "Saving..." : "Save & update lead details"}
    </Button>
    <Button
      className="w-full"
      size="md"
      variant="primary"
      disabled={!!submittingPaymentMethod}
      onClick={() => onShowPlaceOrderConfirm("COD")}
    >
      {submittingPaymentMethod === "COD" ? "Placing..." : "Place order - COD"}
    </Button>
    <Button
      className="w-full"
      size="md"
      variant="secondary"
      disabled={!!submittingPaymentMethod}
      onClick={() => onShowPlaceOrderConfirm("ONLINE")}
    >
      {submittingPaymentMethod === "ONLINE"
        ? "Placing..."
        : "Place order - payment link"}
    </Button>
  </div>
);
