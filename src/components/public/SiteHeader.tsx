"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/kendra-status";
import { getCopy, getLocalizedSettings } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { SiteSettings, WeeklyHour } from "@/types/database";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { LiveStatusBadge } from "./LiveStatusBadge";

interface SiteHeaderProps {
  settings: SiteSettings;
  weeklyHours: WeeklyHour[];
}

export function SiteHeader({ settings, weeklyHours }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { locale } = useLanguage();
  const copy = getCopy(locale);
  const localizedSettings = getLocalizedSettings(settings, locale);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `${copy.enquiry.whatsappPrefix} ${settings.kendra_name}`
  );

  const navLinks = [
    { href: "/#services", label: copy.nav.services },
    { href: "/#how-it-works", label: copy.nav.howItWorks },
    { href: "/#hours", label: copy.nav.timings },
    { href: "/#faq", label: copy.nav.faq },
    { href: "/#contact", label: copy.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#DCE8E3]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex min-h-16 py-2 items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-[#073B4C] hover:text-[#0B4F6C] transition-colors min-w-0 focus:outline-none focus:ring-2 focus:ring-[#008C7A] rounded-lg py-0.5"
            >
              <span className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-lg bg-white border border-[#DCE8E3] overflow-hidden shrink-0">
                <Image
                  src="/brand/logo-icon.jpg"
                  alt="Anshuman Communication Janaseva Kendra logo"
                  fill
                  sizes="40px"
                  priority
                  className="object-contain p-0.5"
                />
              </span>
              <span className="min-w-0">
                <span className="block font-bold text-sm sm:text-base leading-tight truncate text-[#073B4C]">
                  {settings.kendra_name}
                </span>
                <span className="block text-[11px] sm:text-xs text-[#5B6B72] leading-tight mt-0.5 truncate">
                  {copy.brandSubtitle} • {localizedSettings.place}
                </span>
              </span>
            </Link>
            <div className="hidden md:block shrink-0">
              <LiveStatusBadge settings={settings} weeklyHours={weeklyHours} />
            </div>
          </div>

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-5 text-sm font-medium text-[#102A33]"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#008C7A] transition-colors whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#008C7A] rounded px-1 py-1"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            <div className="md:hidden">
              <LiveStatusBadge settings={settings} weeklyHours={weeklyHours} />
            </div>
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-[#DCE8E3] bg-white px-3 min-h-[40px] text-xs sm:text-sm font-semibold text-[#073B4C] hover:bg-[#E8F5F1] transition-colors whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#008C7A]"
            >
              <Phone className="h-4 w-4 text-[#008C7A] shrink-0" aria-hidden="true" />
              <span>{copy.nav.callNow}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 rounded-lg bg-[#073B4C] px-3.5 min-h-[40px] text-xs sm:text-sm font-semibold text-white hover:bg-[#0B4F6C] transition-colors whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#008C7A] focus:ring-offset-2"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.nav.whatsapp}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="xl:hidden inline-flex items-center justify-center rounded-lg min-h-[44px] min-w-[44px] text-[#073B4C] hover:bg-[#E8F5F1] focus:outline-none focus:ring-2 focus:ring-[#008C7A]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Compact mobile language bar so it never crowds the 320px header */}
        <div className="sm:hidden border-t border-[#DCE8E3]/70 py-1.5 flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium text-[#5B6B72]">
            Language / ଭାଷା / भाषा
          </span>
          <LanguageSwitcher />
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="xl:hidden border-t border-[#DCE8E3] py-3 space-y-1"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center rounded-lg px-3 min-h-[44px] text-sm font-medium text-[#102A33] hover:bg-[#E8F5F1] hover:text-[#073B4C]"
              >
                {item.label}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-2 md:hidden">
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DCE8E3] bg-white min-h-[44px] text-sm font-semibold text-[#073B4C]"
              >
                <Phone className="h-4 w-4 text-[#008C7A]" aria-hidden="true" />
                <span>{copy.nav.callNow}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#073B4C] min-h-[44px] text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{copy.nav.whatsapp}</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
