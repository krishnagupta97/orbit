import { Pencil, Trash2 } from "lucide-react";
import { Button } from "../../../components/Button";
import { ListCard } from "../../../components/ListCard";
import type { MobileCardProps } from "../type";

export const MobileCard = ({
  tag,
  onEdit,
  onDelete,
}: MobileCardProps) => {
  const value =
    tag.value != null && String(tag.value).trim() !== ""
      ? String(tag.value)
      : null;

  return (
    <ListCard>
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Tag
            </p>
            <p className="mt-1 break-words text-base font-semibold text-gray-900">
              {tag.name?.trim() || (
                <span className="text-gray-400 italic">N/A</span>
              )}
            </p>
          </div>
          <div
            className="flex shrink-0 items-center gap-1"
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              variant="icon"
              type="button"
              title="Edit"
              aria-label="Edit"
              onClick={() => onEdit(tag)}
            >
              <Pencil size={16} />
            </Button>
            <Button
              variant="iconDanger"
              type="button"
              title="Delete"
              aria-label="Delete"
              onClick={() => onDelete(tag)}
            >
              <Trash2 size={16} />
            </Button>
          </div>
        </div>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
            Value
          </p>
          <p className="mt-1 break-all font-mono text-sm font-medium text-gray-700">
            {value ?? (
              <span className="font-sans font-normal italic text-gray-400">
                —
              </span>
            )}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Is input field
            </p>
            <p
              className={
                tag.isInputField
                  ? "mt-1 text-sm font-semibold text-emerald-700"
                  : "mt-1 text-sm font-medium text-gray-600"
              }
            >
              {tag.isInputField ? "Yes" : "No"}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Disabled
            </p>
            <p
              className={
                tag.isDisabled
                  ? "mt-1 text-sm font-semibold text-amber-700"
                  : "mt-1 text-sm font-medium text-gray-600"
              }
            >
              {tag.isDisabled ? "Yes" : "No"}
            </p>
          </div>
        </div>
      </div>
    </ListCard>
  );
};
