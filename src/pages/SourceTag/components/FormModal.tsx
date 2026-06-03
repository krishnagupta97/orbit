import { useState } from "react";
import type { FormEvent } from "react";
import { X } from "lucide-react";
import { Button } from "../../../components/Button";
import type { FormModalProps } from "../type";

export const FormModal = ({
  isOpen,
  mode,
  initial,
  submitting = false,
  onClose,
  onSubmit,
}: FormModalProps) => {
  const [tagName, setTagName] = useState(() =>
    mode === "edit" && initial ? initial.name : "",
  );
  const [isInputField, setIsInputField] = useState(() =>
    mode === "edit" && initial ? initial.isInputField : false,
  );
  const [isDisabled, setIsDisabled] = useState(() =>
    mode === "edit" && initial ? initial.isDisabled : false,
  );

  const derivedValue = tagName
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const name = tagName.trim();
    if (!name) return;
    const value =
      derivedValue || name.trim().toLowerCase().replace(/\s+/g, "-");
    await onSubmit({
      name,
      value,
      isInputField,
      isDisabled,
    });
  };

  const displayValue =
    (tagName.trim() && derivedValue) || initial?.value || derivedValue || "";

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <Button
        type="button"
        variant="overlay"
        aria-label="Close modal"
        onClick={onClose}
        disabled={submitting}
      />
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-gray-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h2 className="text-lg font-bold text-gray-900">
            {mode === "add" ? "Add New Tag" : "Edit Tag"}
          </h2>
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close"
          >
            <X size={20} />
          </Button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-700">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={tagName}
              onChange={(e) => setTagName(e.target.value)}
              placeholder="e.g. Corporate Credit"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              disabled={submitting}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-700">
              Value (slug)
            </label>
            <input
              type="text"
              readOnly
              value={displayValue}
              placeholder="Auto-generated from name"
              className="w-full rounded-lg border border-gray-100 bg-gray-50 px-3 py-2.5 font-mono text-sm text-gray-600"
            />
            <p className="mt-1 text-xs text-gray-500">
              Derived from the name for the request body.
            </p>
          </div>
          <label className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-gray-100 bg-gray-50/80 px-4 py-3">
            <span className="text-sm font-medium text-gray-800">
              Required input field
            </span>
            <input
              type="checkbox"
              checked={isInputField}
              onChange={(e) => setIsInputField(e.target.checked)}
              disabled={submitting}
              className="size-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-gray-100 bg-gray-50/80 px-4 py-3">
            <span className="text-sm font-medium text-gray-800">
              Disable tag
            </span>
            <input
              type="checkbox"
              checked={isDisabled}
              onChange={(e) => setIsDisabled(e.target.checked)}
              disabled={submitting}
              className="size-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
          </label>
          <Button
            type="submit"
            variant="primary"
            disabled={submitting}
            className="min-h-12 w-full justify-center"
          >
            {submitting
              ? "Saving…"
              : mode === "add"
                ? "Create tag"
                : "Save changes"}
          </Button>
        </form>
      </div>
    </div>
  );
};
