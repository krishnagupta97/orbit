import { useEffect, useState } from "react";
import { Package } from "lucide-react";
import type { ProductThumbProps } from "../type";

export const EditLineItemsProductThumb = ({
  src,
  compact,
}: ProductThumbProps) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt=""
        className={`${
          compact
            ? "size-14 sm:size-16 shrink-0"
            : "size-20 sm:size-24 shrink-0"
        } rounded-lg border border-slate-200/90 object-cover shadow-sm`}
        onError={() => setImgFailed(true)}
      />
    );
  }
  return (
    <div
      className={`${
        compact ? "size-14 sm:size-16 shrink-0" : "size-20 sm:size-24 shrink-0"
      } flex items-center justify-center rounded-lg border border-dashed border-slate-200 bg-white`}
    >
      <Package
        className={compact ? "size-6 text-slate-300" : "size-8 text-slate-300"}
      />
    </div>
  );
};
