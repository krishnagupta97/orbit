import { ImageIcon, Sparkles, Type } from "lucide-react";
import type {
  LineItemPersonalizationBlockProps,
  LinePersonalizedDetails,
} from "../type";
import { SectionEditTrigger } from "./SectionEditTrigger";

export const hasLinePersonalizationContent = (
  p?: LinePersonalizedDetails | null,
): boolean => {
  if (!p) return false;
  const textLines = (p.text ?? []).filter((t) => t?.trim());
  const images = (p.images ?? []).filter((u) => u?.trim());
  return textLines.length > 0 || images.length > 0;
};

export const LineItemPersonalizationBlock = ({
  personalizedDetails: p,
  onEdit,
}: LineItemPersonalizationBlockProps) => {
  const textLines = (p?.text ?? []).filter((t) => t?.trim());
  const images = (p?.images ?? []).filter((u) => u?.trim());

  const hasImages = images.length > 0;
  const hasText = textLines.length > 0;
  const splitLayout = hasImages && hasText;
  const hasContent = hasImages || hasText;

  if (!hasContent && !onEdit) return null;

  if (!hasContent && onEdit) {
    return (
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 text-xs font-bold uppercase tracking-wide text-slate-600">
            <Sparkles
              className="size-3.5 text-amber-500 shrink-0"
              aria-hidden
            />
            <span>Personalisation</span>
          </div>
          <SectionEditTrigger
            label="Add or edit personalisation"
            onClick={onEdit}
          />
        </div>
        <p className="text-sm text-slate-600 leading-relaxed border-l-2 border-amber-200/80 ml-0.5 pl-3">
          No personalisation details uploaded for this product yet. Use Edit to
          add images or text.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 text-xs font-bold uppercase tracking-wide text-slate-600">
          <Sparkles className="size-3.5 text-amber-500 shrink-0" aria-hidden />
          <span>Personalisation</span>
        </div>
        {onEdit ? (
          <SectionEditTrigger label="Edit personalisation" onClick={onEdit} />
        ) : null}
      </div>

      <div
        className={
          splitLayout
            ? "flex flex-col gap-4 border-l-2 border-amber-200/80 pl-3 ml-0.5 sm:flex-row sm:items-start sm:gap-6"
            : "space-y-3 border-l-2 border-amber-200/80 pl-3 ml-0.5"
        }
      >
        {hasImages ? (
          <div
            className={
              splitLayout
                ? "shrink-0 sm:w-[min(11rem,40%)] sm:max-w-[200px]"
                : ""
            }
          >
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              <ImageIcon className="size-3.5 text-slate-400" aria-hidden />
              Images
            </div>
            <ul className="flex flex-wrap gap-2 sm:flex-col sm:items-start">
              {images.map((url, i) => (
                <li key={i}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-lg border border-slate-200 overflow-hidden bg-slate-100 hover:ring-2 hover:ring-violet-300/80 transition-shadow"
                  >
                    <img
                      src={url}
                      alt={`Personalisation image ${i + 1}`}
                      className="h-24 w-24 sm:h-28 sm:w-28 object-cover"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {hasText ? (
          <div className={splitLayout ? "min-w-0 flex-1" : ""}>
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              <Type className="size-3.5 text-slate-400" aria-hidden />
              Text
            </div>
            <ul className="space-y-2">
              {textLines.map((t, i) => (
                <li
                  key={i}
                  className="text-sm text-slate-900 leading-relaxed whitespace-pre-wrap"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
};
