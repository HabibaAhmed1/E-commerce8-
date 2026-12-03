
import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  Package,
  Plus,
  FileText,
  ShoppingCart,
  Settings,
  UserRound,
  UserRoundPen,
  LogOut,
  ChevronUp,
  Wifi,
} from "lucide-react";

const mockUser = {
  name: "Admin User",
  role: "Administrator",
  image: null,
};

export default function Sidebar({
  isOpen,
  onClose,
  user = mockUser,
  onOpenLogoutModal,
}) {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target)
      ) {
        setIsUserMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const links = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Users",
      path: "/dashboard/users",
      icon: Users,
    },
    {
      name: "Products",
      path: "/dashboard/products",
      icon: Package,
    },
    {
      name: "Add Product",
      path: "/dashboard/products/new",
      icon: Plus,
    },
    {
      name: "Orders",
      path: "/dashboard/orders",
      icon: FileText,
    },
    {
      name: "Carts",
      path: "/dashboard/carts",
      icon: ShoppingCart,
    },
    {
      name: "Settings",
      path: "/dashboard/settings",
      icon: Settings,
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-screen w-72 shrink-0 flex-col
          overflow-y-auto border-r p-5
          bg-white text-slate-900
          dark:bg-slate-900 dark:text-white
          shadow-sm transition-all duration-300
          md:sticky md:top-0 md:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        style={{
          borderColor: "var(--border-app)",
        }}
      >
        {/* Brand */}
        <div className="mb-8 shrink-0 px-1">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-500">
            Commerce
          </p>

          <h2
            className="text-2xl font-bold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Admin Panel
          </h2>
        </div>

        {/* Navigation */}
        <nav className="flex shrink-0 flex-col gap-2">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/dashboard"}
                onClick={onClose}
                className={({ isActive }) =>
                  `
                    group flex items-center gap-3
                    rounded-2xl px-4 py-3.5
                    text-sm font-semibold
                    transition-all duration-200
                    ${
                      isActive
                        ? "bg-slate-800 text-white dark:bg-cyan-600"
                        : "hover:bg-slate-100 dark:hover:bg-slate-800"
                    }
                  `
                }
                style={({ isActive }) =>
                  isActive
                    ? {}
                    : { color: "var(--text-primary)" }
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={19}
                      strokeWidth={1.9}
                      className={
                        isActive
                          ? "text-white"
                          : "opacity-80 transition-transform duration-200 group-hover:scale-110"
                      }
                    />

                    <span>{link.name}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="mt-auto shrink-0 pt-8">

  

          {/* API Status Card */}
          <div className="rounded-[24px] bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-600 p-4 text-white shadow-lg shadow-cyan-500/20">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-white" />

              <span className="text-[11px] font-bold uppercase tracking-[0.2em]">
                Live
              </span>

              <Wifi size={15} className="ml-auto" />
            </div>

            <p className="text-sm font-bold leading-6">
              Connected to the E-commerce API
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
