import { Pencil } from "lucide-react";
import { Button } from "../../../../components/Button";
import type { SectionEditTriggerProps } from "../type";

export const SectionEditTrigger = ({
  label,
  onClick,
}: SectionEditTriggerProps) => (
  <Button
    type="button"
    variant="softPrimary"
    size="sm"
    className="!py-1.5 !px-2.5 gap-1.5 text-xs font-semibold"
    onClick={onClick}
    aria-label={label}
  >
    <Pencil className="size-3.5 shrink-0" />
    Edit
  </Button>
);
