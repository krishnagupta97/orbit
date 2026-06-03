import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Loader2, Plus, Trash2, Upload } from "lucide-react";
import { toast } from "react-toastify";
import { Popup } from "../../../../components/Popup";
import { Button } from "../../../../components/Button";
import type { EditPersonalizationModalProps, OrderEditRequest } from "../type";
import { buildOrderEditRequestWithLines } from "../utils";
import { uploadUtilityImage } from "../../../../utils/utilityStorageUpload";

export const EditPersonalizationModal = ({
  isOpen,
  onClose,
  allLines,
  lineIndex,
  onSave,
  saving,
}: EditPersonalizationModalProps) => {
  const [personalizationImageUrls, setPersonalizationImageUrls] = useState<
    string[]
  >([]);
  const [personalizationTextLines, setPersonalizationTextLines] = useState<
    string[]
  >([]);
  const [replacingImageIndex, setReplacingImageIndex] = useState<number | null>(
    null,
  );
  const [addingImage, setAddingImage] = useState(false);

  const formId = useId();
  const addImageInputRef = useRef<HTMLInputElement | null>(null);
  const replaceImageInputRefs = useRef<Record<number, HTMLInputElement | null>>(
    {},
  );

  const selectedLineItem = allLines[lineIndex] ?? null;

  const setReplaceImageInputRef = useCallback(
    (index: number, el: HTMLInputElement | null) => {
      if (el) replaceImageInputRefs.current[index] = el;
      else delete replaceImageInputRefs.current[index];
    },
    [],
  );

  const uploadPersonalizationImage = useCallback(async (file: File) => {
    return uploadUtilityImage(file);
  }, []);

  const handleReplaceImageSelect =
    (index: number): React.ChangeEventHandler<HTMLInputElement> =>
    async (e) => {
      const selectedFile = e.target.files?.[0];
      e.target.value = "";
      if (!selectedFile) return;
      setReplacingImageIndex(index);
      try {
        const { fileUrl } = await uploadPersonalizationImage(selectedFile);
        setPersonalizationImageUrls((previousImageUrls) =>
          previousImageUrls.map((imageUrl, imageIndex) =>
            imageIndex === index ? fileUrl : imageUrl,
          ),
        );
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Upload failed");
      } finally {
        setReplacingImageIndex(null);
      }
    };

  const handleAddImageSelect: React.ChangeEventHandler<
    HTMLInputElement
  > = async (e) => {
    const selectedFile = e.target.files?.[0];
    e.target.value = "";
    if (!selectedFile) return;
    setAddingImage(true);
    try {
      const { fileUrl } = await uploadPersonalizationImage(selectedFile);
      setPersonalizationImageUrls((previousImageUrls) => [
        ...previousImageUrls,
        fileUrl,
      ]);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setAddingImage(false);
    }
  };

  const handleSavePersonalization: React.FormEventHandler = async (e) => {
    e.preventDefault();
    if (!selectedLineItem || allLines.length === 0) return;
    const cleanImageUrls = personalizationImageUrls
      .map((imageUrl) => String(imageUrl).trim())
      .filter((imageUrl) => imageUrl.length > 0);
    const cleanTextLines = personalizationTextLines
      .map((textLine) => String(textLine).trim())
      .filter((textLine) => textLine.length > 0);
    const personalizedDetailMap: Record<string, unknown> = {
      images: cleanImageUrls,
      text: cleanTextLines,
    };
    const body: OrderEditRequest = buildOrderEditRequestWithLines(allLines, {
      lineIndex,
      personalizedDetailMap,
    });
    const ok = await onSave(body);
    if (ok) onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const selectedLine = allLines[lineIndex] ?? null;
    if (!selectedLine) {
      setPersonalizationImageUrls([]);
      setPersonalizationTextLines([]);
      return;
    }
    const personalizedDetails = selectedLine.personalizedDetails;
    setPersonalizationImageUrls(
      [...(personalizedDetails?.images ?? [])].map((imageUrl) =>
        imageUrl == null ? "" : String(imageUrl).trim(),
      ),
    );
    setPersonalizationTextLines(
      [...(personalizedDetails?.text ?? [])].map((textLine) =>
        textLine == null ? "" : String(textLine),
      ),
    );
  }, [isOpen, lineIndex, allLines]);

  if (!isOpen) return null;

  const isSubmittingOrUploading =
    saving || replacingImageIndex !== null || addingImage;

  return (
    <Popup
      isOpen={isOpen}
      onClose={isSubmittingOrUploading ? () => {} : onClose}
      title="Edit personalisation"
      size="large"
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
            disabled={isSubmittingOrUploading}
          >
            {saving ? "Saving…" : "Save"}
          </Button>
        </div>
      }
    >
      {!selectedLineItem ? (
        <p className="text-sm text-slate-600">No line item selected.</p>
      ) : (
        <form
          id={formId}
          onSubmit={handleSavePersonalization}
          className="space-y-6 min-h-0"
        >
          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-800">
              Images
            </h3>
            {personalizationImageUrls.length === 0 ? (
              <p className="mb-3 text-sm text-slate-600">
                No images yet. Add one with the button below.
              </p>
            ) : (
              <ul className="mb-3 space-y-3">
                {personalizationImageUrls.map((imageUrl, imageIndex) => (
                  <li
                    key={imageIndex}
                    className="flex flex-wrap items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3"
                  >
                    <a
                      href={imageUrl || undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0"
                    >
                      <img
                        src={imageUrl}
                        alt={`Personalisation ${imageIndex + 1}`}
                        className="h-20 w-20 rounded-lg border border-slate-200 object-cover"
                      />
                    </a>
                    <div className="min-w-0 flex-1 text-xs break-all text-slate-600">
                      {imageUrl}
                    </div>
                    <div className="ml-auto flex shrink-0 flex-wrap items-center justify-end gap-1.5">
                      <input
                        ref={(el) => setReplaceImageInputRef(imageIndex, el)}
                        type="file"
                        className="hidden"
                        accept="image/png,image/jpeg"
                        onChange={handleReplaceImageSelect(imageIndex)}
                        disabled={isSubmittingOrUploading}
                      />
                      <Button
                        type="button"
                        variant="softPrimary"
                        size="sm"
                        className="!px-2 !py-1 gap-1"
                        onClick={() =>
                          replaceImageInputRefs.current[imageIndex]?.click()
                        }
                        disabled={isSubmittingOrUploading}
                      >
                        {replacingImageIndex === imageIndex ? (
                          <Loader2 className="size-3.5 shrink-0 animate-spin" />
                        ) : (
                          <Upload className="size-3.5 shrink-0" />
                        )}
                        Replace
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        className="!px-2 !py-1 gap-1"
                        onClick={() =>
                          setPersonalizationImageUrls((previousImageUrls) =>
                            previousImageUrls.filter(
                              (_, currentImageIndex) =>
                                currentImageIndex !== imageIndex,
                            ),
                          )
                        }
                        disabled={isSubmittingOrUploading}
                        aria-label={`Remove image ${imageIndex + 1}`}
                      >
                        <Trash2 className="size-3.5 shrink-0" />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <input
              ref={addImageInputRef}
              type="file"
              className="hidden"
              accept="image/png,image/jpeg"
              onChange={handleAddImageSelect}
              disabled={isSubmittingOrUploading}
            />
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="gap-1.5"
              onClick={() => addImageInputRef.current?.click()}
              disabled={isSubmittingOrUploading}
            >
              {addingImage ? (
                <Loader2 className="size-3.5 shrink-0 animate-spin" />
              ) : (
                <Plus className="size-3.5 shrink-0" />
              )}
              Add image
            </Button>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-800">Text</h3>
            {personalizationTextLines.length === 0 ? (
              <p className="mb-3 text-sm text-slate-600">
                No text lines yet. Add a line to enter message or inscription
                text.
              </p>
            ) : (
              <ul className="mb-3 space-y-2 max-h-48 overflow-y-auto pr-1">
                {personalizationTextLines.map((textLine, textLineIndex) => (
                  <li key={textLineIndex} className="flex gap-2 items-start">
                    <textarea
                      value={textLine}
                      onChange={(e) => {
                        const nextTextLine = e.target.value;
                        setPersonalizationTextLines((previousTextLines) =>
                          previousTextLines.map(
                            (currentTextLine, currentTextLineIndex) =>
                              currentTextLineIndex === textLineIndex
                                ? nextTextLine
                                : currentTextLine,
                          ),
                        );
                      }}
                      disabled={isSubmittingOrUploading}
                      rows={2}
                      className="min-w-0 flex-1 rounded-lg border border-slate-200 px-2 py-1.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                    />
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      className="!px-2 !py-1 shrink-0 mt-0.5"
                      onClick={() =>
                        setPersonalizationTextLines((previousTextLines) =>
                          previousTextLines.filter(
                            (_, currentTextLineIndex) =>
                              currentTextLineIndex !== textLineIndex,
                          ),
                        )
                      }
                      disabled={isSubmittingOrUploading}
                      aria-label={`Remove text line ${textLineIndex + 1}`}
                    >
                      <Trash2 className="size-3.5 shrink-0" />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="gap-1.5"
              onClick={() =>
                setPersonalizationTextLines((previousTextLines) => [
                  ...previousTextLines,
                  "",
                ])
              }
              disabled={isSubmittingOrUploading}
            >
              <Plus className="size-3.5 shrink-0" />
              Add text line
            </Button>
          </div>
        </form>
      )}
    </Popup>
  );
};
