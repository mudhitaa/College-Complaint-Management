
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Logo from "./Logo";

function DashboardLayout() {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const basePath = user?.role === "admin" ? "/admin" : "/student";

  const navigation = [
    {
      label: "Dashboard",
      path: basePath,
    },
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-brand-dark text-white transition-transform duration-300 lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-white/15 px-6 py-6">
          <div className="text-white">
            <Logo />
          </div>
          <p className="mt-1 text-xs tracking-widest text-white/60">
            COMPLAINT MANAGEMENT
          </p>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-white/50">
            Menu
          </p>

          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-cream text-brand-dark"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/15 p-4">
          <div className="mb-4 px-3">
            <p className="truncate text-sm font-semibold">
              {user?.name}
            </p>
            <p className="mt-1 text-xs capitalize text-white/60">
              {user?.role}
            </p>
          </div>

          <button
            onClick={logout}
            className="w-full rounded-lg border border-white/20 px-4 py-3 text-left text-sm text-white/90 transition hover:bg-white/10"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div className="min-h-screen lg:pl-64">
        <header className="flex h-16 items-center justify-between border-b border-beige bg-white px-5 sm:px-8">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="rounded-lg p-2 text-brand-dark hover:bg-cream lg:hidden"
            aria-label="Open navigation menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <p className="font-heading text-lg font-semibold text-brand-dark">
            CampusCare
          </p>

          <div className="text-right">
            <p className="text-sm font-semibold text-ink">
              {user?.name}
            </p>
            <p className="text-xs capitalize text-gray-500">
              {user?.role}
            </p>
          </div>
        </header>

        <main className="p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
