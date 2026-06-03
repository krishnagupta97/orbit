import { useEffect, useState } from "react";
import { Camera } from "lucide-react";
import type { DeliveryCaptureImagesCardProps } from "../type";
import { EmptyNote } from "./EmptyNote";
import { SectionCard } from "./SectionCard";

const CaptureImageColumn = ({
  imageUrl,
  label,
}: {
  imageUrl?: string | null;
  label: string;
}) => {
  const [loadError, setLoadError] = useState(false);
  const src = imageUrl?.trim() ?? "";
  const showImage = src.length > 0 && !loadError;

  useEffect(() => {
    setLoadError(false);
  }, [src]);

  return (
    <div className="min-w-0">
      <h3 className="text-xs font-semibold text-slate-600 mb-2.5">{label}</h3>
      <div className="grid h-64 place-items-center rounded-xl border border-dashed border-slate-200/95 bg-slate-50/70 p-2 overflow-hidden">
        {showImage ? (
          <img
            src={src}
            alt=""
            className="max-h-full max-w-full object-contain"
            onError={() => setLoadError(true)}
          />
        ) : (
          <EmptyNote>No image yet</EmptyNote>
        )}
      </div>
    </div>
  );
};

export const DeliveryCaptureImagesCard = ({
  qualityCheckUrl,
  deliveryProofUrl,
}: DeliveryCaptureImagesCardProps) => (
  <SectionCard icon={<Camera />} title="Image captured by Delivery boy">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
      <CaptureImageColumn label="Quality Check" imageUrl={qualityCheckUrl} />
      <CaptureImageColumn
        label="Proof of Delivery"
        imageUrl={deliveryProofUrl}
      />
    </div>
  </SectionCard>
);
