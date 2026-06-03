import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import { get, post, put, del } from "../../service/networkHandler";
import { ORDER_ADMIN_BASE_URL } from "../../service/endpoints";
import { List } from "../../components/List";
import { Header } from "../../components/Header";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { Button } from "../../components/Button";
import { ConfirmDialogBox } from "../../components/ConfirmDialogBox";
import { ResponsiveList } from "../../components/ResponsiveList";
import { ListSkeleton } from "../../components/Skeleton/List";
import type { Column } from "../../components/List/type";
import type {
  SourceTag,
  SourceTagDeleteResponse,
  SourceTagListResponse,
  SourceTagOneResponse,
  FormMode,
  FormPayload,
  SourceTagRequestBody,
} from "./type";
import { EmptyState } from "./components/EmptyState";
import { FormModal } from "./components/FormModal";
import { MobileCard } from "./components/MobileCard";

export const SourceTagList = () => {
  const navigate = useNavigate();
  const [tags, setTags] = useState<SourceTag[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeOnly, setActiveOnly] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<FormMode>("add");
  const [editingTag, setEditingTag] = useState<SourceTag | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SourceTag | null>(null);
  const [modalSubmitting, setModalSubmitting] = useState(false);

  const fetchTags = useCallback(async () => {
    setLoading(true);
    try {
      const res = await get<SourceTagListResponse>(
        `${ORDER_ADMIN_BASE_URL}/source-tags`,
        {
          params: activeOnly ? { status: "active" } : undefined,
        },
      );
      setTags(res.data ?? []);
    } catch (e) {
      toast.error(
        e instanceof Error ? e.message : "Failed to load source tags",
      );
      setTags([]);
    } finally {
      setLoading(false);
    }
  }, [activeOnly]);

  useEffect(() => {
    void fetchTags();
  }, [fetchTags]);

  const showAddModal = () => {
    setModalMode("add");
    setEditingTag(null);
    setShowModal(true);
  };

  const showEditModal = (record: SourceTag) => {
    setModalMode("edit");
    setEditingTag(record);
    setShowModal(true);
  };

  const handleFormSubmit = async (payload: FormPayload) => {
    setModalSubmitting(true);
    try {
      const body: SourceTagRequestBody = {
        name: payload.name,
        value: payload.value,
        isInputField: payload.isInputField,
        isDisabled: payload.isDisabled,
      };
      if (modalMode === "add") {
        const res = await post<SourceTagOneResponse>(
          `${ORDER_ADMIN_BASE_URL}/source-tags`,
          body,
        );
        if (!res.data) throw new Error("No data returned");
        toast.success("Source tag created");
      } else if (editingTag) {
        const res = await put<SourceTagOneResponse>(
          `${ORDER_ADMIN_BASE_URL}/source-tags/${encodeURIComponent(editingTag.id)}`,
          body,
        );
        if (!res.data) throw new Error("No data returned");
        toast.success("Source tag updated");
      }
      setShowModal(false);
      setEditingTag(null);
      await fetchTags();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Request failed");
    } finally {
      setModalSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await del<SourceTagDeleteResponse>(
        `${ORDER_ADMIN_BASE_URL}/source-tags/${encodeURIComponent(deleteTarget.id)}`,
      );
      toast.success("Source tag deleted");
      setDeleteTarget(null);
      await fetchTags();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Delete failed");
    }
  };

  const columns: Column<SourceTag>[] = [
    {
      key: "name",
      title: "Tag",
      render: (value) => (
        <span className="font-semibold text-gray-900">{String(value)}</span>
      ),
    },
    {
      key: "value",
      title: "Value",
      render: (value) => (
        <span className="font-mono text-sm text-gray-700">
          {value != null && String(value) !== "" ? String(value) : "—"}
        </span>
      ),
    },
    {
      key: "isInputField",
      title: "Is input field",
      render: (value) => (
        <span
          className={
            value
              ? "font-semibold text-emerald-700"
              : "font-medium text-gray-600"
          }
        >
          {value ? "Yes" : "No"}
        </span>
      ),
    },
    {
      key: "isDisabled",
      title: "Disabled",
      render: (value) => (
        <span
          className={
            value ? "font-semibold text-amber-700" : "font-medium text-gray-600"
          }
        >
          {value ? "Yes" : "No"}
        </span>
      ),
    },
    {
      key: "id",
      title: "Action",
      render: (_, record) => (
        <div
          className="flex items-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <Button
            variant="icon"
            type="button"
            title="Edit"
            aria-label="Edit"
            onClick={() => showEditModal(record)}
          >
            <Pencil size={16} />
          </Button>
          <Button
            variant="iconDanger"
            type="button"
            title="Delete"
            aria-label="Delete"
            onClick={() => setDeleteTarget(record)}
          >
            <Trash2 size={16} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="h-full px-4 py-6 md:px-8 md:py-8">
      <div className="mb-5 hidden md:mb-6 md:block">
        <Breadcrumbs
          items={[
            { label: "Home", onClick: () => navigate("/") },
            { label: "Source Tag" },
          ]}
        />
      </div>
      <Header
        title="Source Tags"
        description="Manage global source tags for orders and channels"
        actions={
          <Button type="button" variant="primary" onClick={showAddModal}>
            <Plus size={18} strokeWidth={2.5} />
            Add Tag
          </Button>
        }
      />

      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            className="size-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            checked={activeOnly}
            onChange={(e) => setActiveOnly(e.target.checked)}
          />
          Show active only
          <span className="text-gray-500">(excludes disabled tags)</span>
        </label>
      </div>

      <div className="mt-2">
        {loading ? (
          <ListSkeleton />
        ) : tags.length === 0 ? (
          <EmptyState />
        ) : (
          <ResponsiveList
            mobile={
              <div className="space-y-3">
                {tags.map((tag) => (
                  <MobileCard
                    key={tag.id}
                    tag={tag}
                    onEdit={showEditModal}
                    onDelete={setDeleteTarget}
                  />
                ))}
              </div>
            }
            desktop={
              <List
                columns={columns}
                data={tags}
                loading={false}
                columnFractions={[2, 1.2, 1, 1, 1]}
              />
            }
          />
        )}
      </div>

      <FormModal
        key={`${modalMode}-${editingTag?.id ?? "new"}-${showModal ? "open" : "closed"}`}
        isOpen={showModal}
        mode={modalMode}
        initial={editingTag}
        submitting={modalSubmitting}
        onClose={() => {
          if (modalSubmitting) return;
          setShowModal(false);
          setEditingTag(null);
        }}
        onSubmit={handleFormSubmit}
      />

      <ConfirmDialogBox
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete tag"
        message={
          deleteTarget
            ? `Are you sure you want to delete “${deleteTarget.name}”? This cannot be undone.`
            : ""
        }
        icon="default"
        primaryButton={{
          text: "Delete",
          onClick: handleConfirmDelete,
          variant: "danger",
        }}
        secondaryButton={{
          text: "Cancel",
          onClick: () => setDeleteTarget(null),
          variant: "secondary",
        }}
      />
    </div>
  );
};
