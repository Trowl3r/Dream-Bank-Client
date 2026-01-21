import { Link, useNavigate } from "@tanstack/react-router";
import { LogOut, Menu, User } from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import useAuth from "@/features/auth/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

export function Navbar() {
  const { user, logout, token } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate({ to: "/login" });
  }, [token, navigate]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo & Menu */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => console.log("Hello World")}
            className="text-slate-500 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600">
              <span className="text-sm font-bold text-white">D</span>
            </div>
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              Dream Bank
            </span>
          </div>
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {[t("default.nav-overview"), t("default.nav-accounts")].map(
            (item) => (
              <Link
                key={item}
                to="/"
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  item === "Overview"
                    ? "bg-slate-100 text-slate-900"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {item}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          {/* <Button
            variant="ghost"
            size="icon"
            onClick={onNotificationClick}
            className="relative text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-teal-500" />
          </Button> */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex cursor-pointer items-center gap-2 rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                aria-label="Profile"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100">
                  <User className="h-4 w-4 text-slate-600" />
                </div>
                <span className="hidden text-sm font-medium text-slate-900 sm:block">
                  {user ? `${user.firstName} ${user.lastName}` : "Guest"}
                </span>
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={logout}>
                <LogOut className="h-4 w-4 text-red-500" />
                <span className="text-red-500 hover:text-red-500">
                  {t("default.logout")}
                </span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
