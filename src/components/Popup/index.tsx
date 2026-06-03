import { createPortal } from "react-dom";
import type { PopupProps } from "./type";

const POPUP_PORTAL_Z = "z-[110]";

export const Popup = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = "medium",
}: PopupProps) => {
  if (!isOpen) return null;

  const sizeClasses = {
    small: "max-w-md",
    medium: "max-w-lg",
    large: "max-w-2xl",
    xlarge: "w-full max-w-[min(72rem,calc(100vw-2rem))]",
  };

  return createPortal(
    <div
      className={`fixed inset-0 ${POPUP_PORTAL_Z} flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm`}
      // onClick={onClose}
    >
      <div
        className={`flex max-h-[min(90vh,calc(100dvh-2rem))] w-full min-h-0 flex-col rounded-xl border border-gray-100 bg-white shadow-2xl ${sizeClasses[size]}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-gray-200 px-6 py-4">
          {title && (
            <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          )}
          <button
            className="ml-auto p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors text-2xl leading-none"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        {footer != null ? (
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-b-xl">
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-4">
              {children}
            </div>
            <div className="shrink-0 border-t border-gray-200 bg-white px-6 py-4">
              {footer}
            </div>
          </div>
        ) : (
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-4 rounded-b-xl">
            {children}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
};
