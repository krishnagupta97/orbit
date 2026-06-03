import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AlertCircle, X } from "lucide-react";
import { Button } from "../Button";
import type { ConfirmDialogBoxProps } from "./type";

export const ConfirmDialogBox = ({
  isOpen,
  onClose,
  title,
  message,
  icon,
  primaryButton,
  secondaryButton,
  size = "medium",
}: ConfirmDialogBoxProps) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [storedContent, setStoredContent] = useState({
    title,
    message,
    icon,
    primaryButton,
    secondaryButton,
  });

  useEffect(() => {
    if (isOpen) {
      // Update stored content when opening
      setStoredContent({
        title,
        message,
        icon,
        primaryButton,
        secondaryButton,
      });
      setShouldRender(true);
      // Trigger fade in animation
      setTimeout(() => setIsAnimating(true), 10);
    } else {
      // Trigger fade out animation
      setIsAnimating(false);
      // Remove from DOM after animation completes
      setTimeout(() => setShouldRender(false), 300);
    }
  }, [isOpen, title, message, icon, primaryButton, secondaryButton]);

  if (!shouldRender) return null;

  const sizeClasses = {
    small: "max-w-md",
    medium: "max-w-lg",
    large: "max-w-2xl",
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Use stored content during fade-out to prevent text from disappearing
  const currentTitle = isOpen ? title : storedContent.title;
  const currentMessage = isOpen ? message : storedContent.message;
  const currentIcon = isOpen ? icon : storedContent.icon;
  const currentPrimaryButton = isOpen
    ? primaryButton
    : storedContent.primaryButton;
  const currentSecondaryButton = isOpen
    ? secondaryButton
    : storedContent.secondaryButton;

  // Determine icon to display - use red for cancel/danger actions
  const displayIcon =
    currentIcon === "default" || !currentIcon ? (
      <AlertCircle className="h-8 w-8 text-red-600" />
    ) : typeof currentIcon === "string" ? (
      <AlertCircle className="h-8 w-8 text-red-600" />
    ) : (
      currentIcon
    );

  return createPortal(
    <div
      className={`fixed inset-0 z-[110] flex items-center justify-center bg-black/30 p-4 backdrop-blur-sm transition-opacity duration-300 ${
        isAnimating ? "opacity-100" : "opacity-0"
      }`}
      onClick={handleBackdropClick}
    >
      <div
        className={`relative flex max-h-[min(90vh,calc(100dvh-2rem))] min-h-0 w-full flex-col rounded-xl border border-gray-100 bg-white shadow-2xl ${sizeClasses[size]} transition-all duration-300 ${
          isAnimating ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
        style={{
          boxShadow:
            "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.05)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <Button
          variant="ghost"
          type="button"
          className="absolute right-4 top-4 z-10 rounded-full p-2 text-gray-400 hover:text-gray-600"
          onClick={onClose}
          aria-label="Close"
          disabled={!isOpen && isAnimating}
        >
          <X size={20} />
        </Button>

        {/* Icon + title (fixed at top of card) */}
        <div className="flex shrink-0 flex-col items-center px-6 pb-4 pt-8">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            {displayIcon}
          </div>

          {currentTitle && (
            <h2 className="mb-2 text-xl font-semibold text-gray-900">
              {currentTitle}
            </h2>
          )}
        </div>

        {/* Message (scrolls when long) */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-2">
          {currentMessage && (
            <p className="text-center text-sm leading-relaxed text-gray-600 whitespace-pre-line">
              {currentMessage}
            </p>
          )}
        </div>

        {/* CTAs (sticky at bottom of card) */}
        <div className="flex shrink-0 items-center justify-center gap-3 rounded-b-xl border-t border-gray-100 bg-white px-6 py-4">
          {currentSecondaryButton && (
            <Button
              type="button"
              size="md"
              variant={
                currentSecondaryButton.variant === "danger"
                  ? "softDanger"
                  : currentSecondaryButton.variant === "primary"
                    ? "softPrimary"
                    : "secondary"
              }
              disabled={currentSecondaryButton.disabled}
              onClick={() => {
                if (currentSecondaryButton.onClick) {
                  currentSecondaryButton.onClick();
                }
                onClose();
              }}
            >
              {currentSecondaryButton.text || "Cancel"}
            </Button>
          )}

          {currentPrimaryButton && (
            <Button
              type="button"
              size="md"
              variant={
                currentPrimaryButton.variant === "danger"
                  ? "danger"
                  : currentPrimaryButton.variant === "secondary"
                    ? "dark"
                    : "primary"
              }
              disabled={
                currentPrimaryButton.disabled || currentPrimaryButton.loading
              }
              className={
                currentPrimaryButton.variant !== "danger" &&
                currentPrimaryButton.variant !== "secondary"
                  ? "shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30"
                  : ""
              }
              onClick={() => {
                if (currentPrimaryButton.onClick) {
                  currentPrimaryButton.onClick();
                }
                if (!currentPrimaryButton.keepOpen) {
                  onClose();
                }
              }}
            >
              {currentPrimaryButton.loading && (
                <span className="inline-block size-4 animate-spin rounded-full border-2 border-white border-b-transparent" />
              )}
              {currentPrimaryButton.text || "Confirm"}
            </Button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};
