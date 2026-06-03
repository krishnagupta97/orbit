import { ConfirmDialogBox } from "../../../../components/ConfirmDialogBox";
import type { RemoveLineItemConfirmDialogProps } from "../type";

export const RemoveLineItemConfirmDialog = ({
  target,
  busy,
  onClose,
  onConfirm,
}: RemoveLineItemConfirmDialogProps) => (
  <ConfirmDialogBox
    isOpen={target != null}
    onClose={onClose}
    title="Remove this product?"
    message={
      target
        ? `${target.title} will be removed from the cart. You can add it again later if the catalog still lists it.`
        : undefined
    }
    icon="default"
    primaryButton={{
      text: busy ? "Removing..." : "Yes, remove",
      variant: "danger",
      disabled: busy,
      loading: busy,
      onClick: onConfirm,
    }}
    secondaryButton={{
      text: "Cancel",
      variant: "secondary",
      disabled: busy,
      onClick: onClose,
    }}
    size="small"
  />
);
