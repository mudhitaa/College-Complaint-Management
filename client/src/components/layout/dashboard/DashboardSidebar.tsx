
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  History,
  Search,
  Settings,
  LogOut,
  X,
} from "lucide-react";

import { useAuth } from "../../../context/AuthContext";
import Logo from "../Logo";

interface DashboardSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

function DashboardSidebar({
  isOpen,
  onClose,
}: DashboardSidebarProps) {
  const { user, logout } = useAuth();

  const basePath = user?.role === "admin" ? "/admin" : "/student";

  const navigation =
    user?.role === "admin"
      ? [
          { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
          { label: "All Complaints", path: "/admin/complaints", icon: FileText },
          { label: "Search Complaints", path: "/admin/search", icon: Search },
          { label: "Complaint History", path: "/admin/history", icon: History },
          { label: "Settings", path: "/admin/settings", icon: Settings },
        ]
      : [
          { label: "Dashboard", path: "/student", icon: LayoutDashboard },
          { label: "My Complaints", path: "/student/complaints", icon: FileText },
          { label: "Submit Complaint", path: "/student/submit", icon: PlusCircle },
          { label: "Complaint History", path: "/student/history", icon: History },
          { label: "Settings", path: "/student/settings", icon: Settings },
        ];

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r-[5px] border-brand-dark bg-brand-dark text-white shadow-xl transition-transform duration-300 ease-in-out lg:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Logo */}
      <div className="flex min-h-28 items-center bg-cream px-6 py-5">
        <div>
          <Logo to={basePath} size="large" />
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-dark/70">
            Complaint Management
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-6">
        <div className="mb-5 flex items-center justify-between px-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
            Main Menu
          </p>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-white/70 transition hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === basePath}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-cream text-brand-dark shadow-sm"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* User profile and logout */}
      <div className="border-t border-white/15 p-5">
      
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl border border-white/20 px-4 py-3 text-sm text-white/85 transition hover:border-white/40 hover:bg-white/10 hover:text-white"
        >
          <LogOut size={18} strokeWidth={1.8} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default DashboardSidebar;
