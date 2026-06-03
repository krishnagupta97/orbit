import { Package } from "lucide-react";
import { useEffect, useState } from "react";
import type { LineThumbProps } from "../type";

export const LineItemsLineThumb = ({ imageUrl, compact }: LineThumbProps) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  const box = compact ? "size-14 sm:size-16" : "size-20 sm:size-24";
  const url = imageUrl?.trim();
  if (url && !failed) {
    return (
      <img
        src={url}
        alt=""
        className={`${box} shrink-0 rounded-lg border border-slate-200/80 object-cover shadow-sm`}
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <div
      className={`${box} shrink-0 rounded-lg border border-dashed border-slate-200 bg-white flex items-center justify-center`}
    >
      <Package
        className={compact ? "size-6 text-slate-300" : "size-8 text-slate-300"}
      />
    </div>
  );
};
