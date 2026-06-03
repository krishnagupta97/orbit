import { useCallback, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import { Sidebar } from "../Sidebar";
import { MobileHamburger } from "../MobileHamburger";

export const Layout = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const closeMobileNav = useCallback(() => setMobileNavOpen(false), []);

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="relative z-[100] hidden w-[72px] shrink-0 overflow-visible md:block">
        <Sidebar />
      </div>
      <div className="relative z-0 flex min-w-0 flex-1 flex-col overflow-hidden bg-gray-50">
        <header className="sticky top-0 z-[90] flex shrink-0 items-center justify-between gap-4 border-b border-gray-200/90 bg-white/95 px-4 py-3 shadow-sm backdrop-blur-md md:hidden">
          <Link
            to="/dashboard"
            className="min-w-0 shrink outline-none ring-blue-500/40 ring-offset-2 focus-visible:ring-2"
            aria-label="Home"
          >
            <img
              src="/logo.svg"
              alt="Ferns N Petals"
              className="h-8 max-h-[2.125rem] w-auto max-w-[min(148px,50vw)] object-contain object-left"
            />
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen(true)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200/90 bg-gradient-to-br from-gray-50 to-white text-slate-700 shadow-sm transition-all hover:border-gray-300 hover:bg-gray-50 hover:text-slate-900 active:scale-[0.97]"
          >
            <Menu size={21} strokeWidth={2.25} />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="min-h-full">
            <Outlet />
          </div>
        </div>
      </div>
      <MobileHamburger open={mobileNavOpen} onClose={closeMobileNav} />
    </div>
  );
};
