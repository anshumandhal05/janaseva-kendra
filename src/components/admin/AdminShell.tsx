"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ClipboardList,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  X,
} from "lucide-react";
import { signOutAction } from "@/app/admin/actions";
import type { SiteSettings, WeeklyHour } from "@/types/database";
import { LoginStatusModal } from "./LoginStatusModal";
import { LogoutStatusModal } from "./LogoutStatusModal";

interface AdminShellProps {
  adminEmail: string;
  settings: SiteSettings | null;
  weeklyHours: WeeklyHour[];
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/services", label: "Services", icon: ClipboardList },
  { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquare },
  { href: "/admin/settings", label: "Settings & Timings", icon: Settings },
];

export function AdminShell({
  adminEmail,
  settings,
  weeklyHours,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const isFreshParam = params.get("freshLogin") === "1";
    const isFreshStorage =
      window.sessionStorage.getItem("jk_fresh_login") === "1";

    if (isFreshParam || isFreshStorage) {
      window.sessionStorage.removeItem("jk_fresh_login");
      if (isFreshParam) {
        router.replace(pathname);
      }
      const timer = setTimeout(() => {
        setShowLoginModal(true);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [pathname, router]);

  const handleLogoutClick = () => {
    setMobileMenuOpen(false);
    if (settings) {
      setShowLogoutModal(true);
    } else {
      void signOutAction();
    }
  };

  return (
    <div className="min-h-screen bg-[#F7FBF9] flex flex-col">
      <header className="sticky top-0 z-30 bg-[#073B4C] text-white border-b border-[#0B4F6C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/admin"
              className="flex items-center gap-2.5 focus:outline-none focus:ring-2 focus:ring-[#35B558] rounded-lg"
            >
              <span className="relative h-9 w-9 rounded-lg bg-white overflow-hidden shrink-0">
                <Image
                  src="/brand/logo-icon.jpg"
                  alt="Anshuman Communication Janaseva Kendra logo"
                  fill
                  sizes="36px"
                  className="object-contain p-0.5"
                />
              </span>
              <span className="min-w-0">
                <span className="block font-bold text-sm sm:text-base text-white whitespace-nowrap">
                  Anshuman Admin
                </span>
                <span className="block md:hidden text-[11px] text-[#E8F5F1]/80 truncate max-w-[170px]">
                  {adminEmail}
                </span>
              </span>
            </Link>
          </div>

          <nav
            aria-label="Admin Navigation"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 min-h-[40px] text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-[#008C7A] text-white"
                      : "text-[#E8F5F1]/90 hover:bg-[#0B4F6C] hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2 shrink-0">
            <span className="hidden xl:inline text-xs text-[#E8F5F1]/80 truncate max-w-[160px]">
              {adminEmail}
            </span>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-[#0B4F6C] px-3 min-h-[38px] text-xs font-semibold text-white whitespace-nowrap hover:bg-[#008C7A] transition-colors"
            >
              <span>Public Site</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleLogoutClick}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-transparent px-3 min-h-[38px] text-xs font-semibold text-white whitespace-nowrap hover:bg-white/10 transition-colors"
            >
              <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle admin menu"
            className="md:hidden inline-flex items-center justify-center rounded-lg min-h-[44px] min-w-[44px] text-white hover:bg-[#0B4F6C] focus:outline-none focus:ring-2 focus:ring-[#35B558] shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Admin Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Admin Navigation"
            className="md:hidden border-t border-[#0B4F6C] bg-[#073B4C] px-4 py-3 space-y-1.5 shadow-md"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2.5 rounded-xl px-3.5 min-h-[44px] text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#008C7A] text-white"
                      : "text-[#E8F5F1] hover:bg-[#0B4F6C]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}

            <div className="border-t border-[#0B4F6C] pt-2.5 mt-2 grid grid-cols-2 gap-2">
              <Link
                href="/"
                target="_blank"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-[#0B4F6C] min-h-[44px] text-xs font-semibold text-white"
              >
                <span>Public Site</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={handleLogoutClick}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#F58220]/50 bg-[#FFF1E6]/10 min-h-[44px] text-xs font-semibold text-[#FFF1E6]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {children}
      </main>

      {showLoginModal && settings && (
        <LoginStatusModal
          settings={settings}
          weeklyHours={weeklyHours}
          onDone={() => setShowLoginModal(false)}
        />
      )}

      {showLogoutModal && settings && (
        <LogoutStatusModal
          settings={settings}
          weeklyHours={weeklyHours}
          onClose={() => setShowLogoutModal(false)}
        />
      )}
    </div>
  );
}
