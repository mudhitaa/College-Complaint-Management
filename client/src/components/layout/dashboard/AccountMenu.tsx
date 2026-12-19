
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronDown,
  UserRound,
  Settings,
} from "lucide-react";

import { useAuth } from "../../../context/AuthContext";

function AccountMenu() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const accountPath =
    user?.role === "admin" ? "/admin/settings" : "/student/settings";

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  if (!user) return null;

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="flex items-center gap-3 rounded-xl px-3 py-2 transition hover:border-white/40 hover:bg-white/10 hover:text-white"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-brand-dark">
          <UserRound size={20} />
        </div>

        <div className="hidden text-left sm:block">
          <p className="max-w-36 truncate text-sm font-semibold text-cream">
            {user.name}
          </p>
          <p className="text-xs capitalize text-cream/70">
            {user.role}
          </p>
        </div>

        <ChevronDown
          size={18}
          className={`text-cream transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-3 w-72 overflow-hidden rounded-xl border border-[#681D1D] bg-brand-dark shadow-xl"
        >
          <div className="border-b border-[#681D1D] bg-cream px-5 py-4">
            <p className="truncate font-semibold text-brand-dark">
              {user.name}
            </p>

            <p className="mt-1 truncate text-sm text-brand-dark/70">
              {user.email}
            </p>

            <p className="mt-2 text-xs font-medium capitalize text-brand-dark/80">
              {user.role} account
            </p>
          </div>

          <div className="p-2">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setIsOpen(false);
                navigate(accountPath);
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-cream transition hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <Settings size={18} />
              Account Settings
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AccountMenu;
