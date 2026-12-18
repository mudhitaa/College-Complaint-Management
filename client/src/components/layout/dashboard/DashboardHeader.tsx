
import { Menu } from "lucide-react";
import { useLocation } from "react-router-dom";

import AccountMenu from "./AccountMenu";

interface DashboardHeaderProps {
  onMenuClick: () => void;
}

const pageTitles: Record<string, string> = {
  "/student": "Dashboard",
  "/student/complaints": "My Complaints",
  "/student/submit": "Submit Complaint",
  "/student/history": "Complaint History",
  "/student/settings": "Account Settings",

  "/admin": "Dashboard",
  "/admin/complaints": "All Complaints",
  "/admin/search": "Search Complaints",
  "/admin/history": "Complaint History",
  "/admin/settings": "Account Settings",
};

function DashboardHeader({ onMenuClick }: DashboardHeaderProps) {
  const location = useLocation();

  const pageTitle =
    pageTitles[location.pathname] ?? "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between bg-brand-dark px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-cream transition hover:bg-[#A83232] lg:hidden"
        >
          <Menu size={23} />
        </button>

        <h1 className="truncate font-heading text-xl font-semibold text-cream sm:text-2xl">
          {pageTitle}
        </h1>
      </div>

      <AccountMenu />
    </header>
  );
}

export default DashboardHeader;
