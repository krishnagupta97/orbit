import { Link, useLocation, useNavigate } from "react-router-dom";
import { Tooltip } from "../Tooltip";
import { navItems } from "./static";
import { isNavPathActive } from "./isNavActive";

export const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const redirectToHome = () => {
    navigate("/");
  };

  return (
    <aside className="relative z-[100] flex h-full w-[72px] overflow-visible">
      {/* Main sidebar - light blue background */}
      <div className="h-full w-[72px] bg-gradient-to-br from-blue-50 via-sky-50 to-blue-100 relative">
        {/* Subtle gradient orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-blue-300/25 rounded-full blur-3xl" />
          <div className="absolute top-1/3 -left-20 w-40 h-40 bg-sky-400/20 rounded-full blur-2xl" />
          <div className="absolute bottom-20 right-0 w-48 h-48 bg-blue-200/20 rounded-full blur-3xl" />
        </div>

        {/* Soft overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-blue-100/30 pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full p-3">
          {/* Logo */}
          <div className="mb-4 flex justify-center">
            <Tooltip content="Home" side="right">
              <div className="relative flex items-center justify-center p-2.5 w-12 h-12">
                <img
                  src="/logo.svg"
                  alt=""
                  aria-label="Home"
                  className="object-contain w-7 h-7 scale-[2] cursor-pointer"
                  onClick={redirectToHome}
                />
              </div>
            </Tooltip>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto overflow-x-visible scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-transparent">
            <ul className="space-y-2">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                const active = isNavPathActive(location.pathname, item.path);

                return (
                  <li key={item.id} className="flex justify-center">
                    <Tooltip content={item.label} side="right">
                      <Link
                        to={item.path}
                        aria-label={item.label}
                        className={`
                        relative flex items-center justify-center group transition-all duration-200
                        p-1 rounded-xl w-full
                      `}
                      >
                        {/* Background */}
                        <div
                          className={`
                          absolute inset-0 transition-all duration-200 rounded-xl
                          ${
                            active
                              ? "bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 shadow-lg shadow-blue-500/40"
                              : "bg-transparent group-hover:bg-blue-100/60"
                          }
                        `}
                        />

                        {/* Icon container */}
                        <div className="relative flex-shrink-0">
                          <div
                            className={`
                            flex items-center justify-center rounded-xl transition-all duration-200
                            w-10 h-10
                            ${
                              active
                                ? "bg-white/20"
                                : "bg-transparent group-hover:bg-blue-200/70"
                            }
                          `}
                          >
                            <IconComponent
                              className={`transition-colors duration-200 ${
                                active
                                  ? "text-white"
                                  : "text-slate-600 group-hover:text-blue-700"
                              }`}
                              size={20}
                              strokeWidth={active ? 2.5 : 2}
                            />
                          </div>
                        </div>
                      </Link>
                    </Tooltip>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      {/* Shadow overlay */}
      <div className="absolute top-0 right-0 h-full w-8 pointer-events-none">
        <div className="h-full w-full bg-gradient-to-l from-slate-200/30 via-slate-100/10 to-transparent" />
      </div>

      <style>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(59, 130, 246, 0.35);
          border-radius: 10px;
        }
        
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: rgba(59, 130, 246, 0.55);
        }
      `}</style>
    </aside>
  );
};
