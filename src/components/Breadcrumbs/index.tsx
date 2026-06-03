import React from "react";
import { ChevronRight } from "lucide-react";
import type { BreadcrumbsProps } from "./type";

export const Breadcrumbs = ({ items, className = "" }: BreadcrumbsProps) => {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <nav
      className={`flex items-center gap-2 text-sm ${className}`}
      aria-label="Breadcrumb"
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        const hasClickHandler = item.onClick && !isLast;

        return (
          <React.Fragment key={index}>
            {hasClickHandler ? (
              <button
                onClick={item.onClick}
                className="text-gray-600 hover:text-gray-900 transition-colors cursor-pointer flex items-center gap-2"
              >
                <span>{item.label}</span>
              </button>
            ) : (
              <span
                className={
                  isLast ? "text-gray-900 font-semibold" : "text-gray-600"
                }
              >
                {item.label}
              </span>
            )}
            {!isLast && (
              <ChevronRight size={16} className="text-gray-400 flex-shrink-0" />
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
