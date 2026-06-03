import { useCallback, useEffect, useId, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { get } from "../../../../service/networkHandler";
import { ORDER_ADMIN_BASE_URL } from "../../../../service/endpoints";
import { Button } from "../../../../components/Button";
import { Popup } from "../../../../components/Popup";
import { Selector } from "../../../../components/Selector";
import type { SourceTag, SourceTagListResponse } from "../../../SourceTag/type";
import type { EditSourceTagModalProps, SourceTagPatch } from "../type";

const normalizeReason = (r: string | undefined) => (r ?? "").trim();

const tagsEqual = (a: SourceTagPatch, b: SourceTagPatch) =>
  a.name === b.name &&
  a.value === b.value &&
  normalizeReason(a.reason) === normalizeReason(b.reason);

export const EditSourceTagModal = ({
  isOpen,
  onClose,
  order,
  saving,
  onSave,
}: EditSourceTagModalProps) => {
  const formId = useId();
  const [tags, setTags] = useState<SourceTag[]>([]);
  const [listLoading, setListLoading] = useState(false);
  const [selectedValue, setSelectedValue] = useState<string | undefined>();
  const [reason, setReason] = useState("");

  const currentSourceTag = useMemo((): SourceTagPatch | null => {
    const st = order.sourceTag;
    if (!st) return null;
    const n = st.name?.trim() ?? "";
    const v = st.value?.trim() ?? "";
    if (n === "" && v === "") return null;
    return {
      name: n,
      value: v,
      reason: normalizeReason(st.reason ?? undefined),
    };
  }, [order.sourceTag]);

  const options = useMemo(() => {
    const pickable = tags.filter((t) => !t.isDisabled);
    const list = pickable.map((t) => ({
      value: t.value,
      label: t.name,
    }));
    if (
      currentSourceTag &&
      !list.some((o) => o.value === currentSourceTag.value)
    ) {
      return [
        {
          value: currentSourceTag.value,
          label: currentSourceTag.name,
        },
        ...list,
      ];
    }
    return list;
  }, [tags, currentSourceTag]);

  const fetchSourceTags = useCallback(async () => {
    setListLoading(true);
    try {
      const res = await get<SourceTagListResponse>(
        `${ORDER_ADMIN_BASE_URL}/source-tags`,
        {
          params: { status: "active" },
        },
      );
      setTags(res.data ?? []);
    } catch (e) {
      toast.error(
        e instanceof Error ? e.message : "Failed to load source tags",
      );
      setTags([]);
    } finally {
      setListLoading(false);
    }
  }, []);

  const buildSourceTagPayload = useCallback((): {
    sourceTag: SourceTagPatch;
  } => {
    if (selectedValue == null || selectedValue === "") {
      return { sourceTag: { name: "", value: "" } };
    }
    const trimmedReason = normalizeReason(reason);
    const withSourceTagReason = (
      p: Pick<SourceTagPatch, "name" | "value">,
    ): SourceTagPatch => ({
      ...p,
      reason: trimmedReason,
    });

    const selectedSourceTag = tags.find((t) => t.value === selectedValue);
    if (selectedSourceTag) {
      return {
        sourceTag: withSourceTagReason({
          name: selectedSourceTag.name,
          value: selectedSourceTag.value,
        }),
      };
    }
    if (currentSourceTag && currentSourceTag.value === selectedValue) {
      return {
        sourceTag: withSourceTagReason({
          name: currentSourceTag.name,
          value: currentSourceTag.value,
        }),
      };
    }
    return {
      sourceTag: withSourceTagReason({
        name: selectedValue,
        value: selectedValue,
      }),
    };
  }, [selectedValue, tags, currentSourceTag, reason]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = buildSourceTagPayload();
    if (currentSourceTag) {
      if (tagsEqual(body.sourceTag, currentSourceTag)) {
        onClose();
        return;
      }
    } else if (body.sourceTag.name === "" && body.sourceTag.value === "") {
      onClose();
      return;
    }
    await onSave(body);
  };

  useEffect(() => {
    if (!isOpen) return;
    void fetchSourceTags();
  }, [isOpen, fetchSourceTags]);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedValue(currentSourceTag?.value);
    setReason(currentSourceTag?.reason ?? "");
  }, [isOpen, currentSourceTag]);

  return (
    <Popup
      isOpen={isOpen}
      onClose={onClose}
      title="Edit source tag"
      size="medium"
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
            disabled={saving}
          >
            {saving ? "Saving…" : "Save"}
          </Button>
        </div>
      }
    >
      <form id={formId} onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            className="mb-1.5 block text-sm font-medium text-slate-700"
            htmlFor={`${formId}-source-tag`}
          >
            Source tag
          </label>
          <div id={`${formId}-source-tag`} className="w-full min-w-0">
            <Selector
              options={options}
              value={selectedValue}
              onChange={(v) => setSelectedValue(v)}
              placeholder={listLoading ? "Loading…" : "Select a source tag"}
              isDisabled={saving || listLoading}
              isClearable
              className="w-full"
            />
          </div>
        </div>
        <div className="border-t border-slate-200 pt-4 mt-2 space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Reason <span className="font-normal normal-case">(optional)</span>
          </label>
          <textarea
            value={reason}
            onChange={(ev) => setReason(ev.target.value)}
            disabled={saving}
            rows={3}
            placeholder="Why this source tag applies (shown next to the tag in metadata)"
            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
          />
        </div>
      </form>
    </Popup>
  );
};
