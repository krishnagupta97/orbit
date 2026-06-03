import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { navItems } from "../Sidebar/static";
import { isNavPathActive } from "../Sidebar/isNavActive";
import type { MobileHamburgerProps } from "./type";

export const MobileHamburger = ({ open, onClose }: MobileHamburgerProps) => {
  const location = useLocation();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const drawer = (
    <div className="fixed inset-0 z-[200] md:hidden" role="presentation">
      <button
        type="button"
        aria-label="Close menu"
        className="absolute inset-0 bg-slate-900/40"
        onClick={onClose}
      />

      <div
        className="absolute right-0 top-0 bottom-0 flex w-[min(300px,88vw)] flex-col border-l border-blue-100 bg-gradient-to-b from-white via-sky-50 to-blue-50 shadow-[-12px_0_40px_-10px_rgba(30,58,138,0.32)]"
        role="dialog"
        aria-modal="true"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4">
          <span className="text-lg font-semibold tracking-[0.18em] text-slate-800">
            MENU
          </span>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={onClose}
            className="-mr-1 flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X size={24} strokeWidth={2} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 pb-8">
          <ul className="space-y-1.5">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const active = isNavPathActive(location.pathname, item.path);
              return (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    onClick={onClose}
                    className={[
                      "flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-medium tracking-tight transition-colors duration-150",
                      active
                        ? "bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 text-white shadow-md shadow-blue-500/25"
                        : "text-slate-700 hover:bg-sky-100 active:bg-sky-200",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors",
                        active
                          ? "border-white/25 bg-white/15 text-white"
                          : "border-slate-200 bg-white text-slate-600 shadow-sm shadow-slate-200/40",
                      ].join(" ")}
                    >
                      <IconComponent size={21} strokeWidth={active ? 2.25 : 2} />
                    </span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );

  return createPortal(drawer, document.body);
};
