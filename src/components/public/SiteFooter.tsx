"use client";

import Image from "next/image";
import Link from "next/link";
import { getCopy, getLocalizedSettings } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { SiteSettings } from "@/types/database";

interface SiteFooterProps {
  settings: SiteSettings;
}

export function SiteFooter({ settings }: SiteFooterProps) {
  const { locale } = useLanguage();
  const copy = getCopy(locale);
  const localized = getLocalizedSettings(settings, locale);

  return (
    <footer className="bg-[#073B4C] text-[#DCE8E3] pb-24 sm:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="relative h-12 w-36 sm:w-44 rounded-xl bg-white px-2 py-1 overflow-hidden shrink-0">
              <Image
                src="/brand/logo-full.jpg"
                alt={`${settings.kendra_name} Janaseva Kendra logo`}
                fill
                sizes="176px"
                className="object-contain p-1"
              />
            </div>
            <div className="min-w-0 space-y-0.5">
              <p className="font-bold text-sm sm:text-base text-white">
                {settings.kendra_name}
              </p>
              <p className="text-xs text-[#E8F5F1]/85">
                {copy.brandSubtitle}, {localized.place}
              </p>
              <p className="text-xs text-[#E8F5F1]/75">
                {localized.address} • {settings.phone}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <Link
              href="/#services"
              className="inline-flex items-center min-h-[44px] hover:text-white transition-colors"
            >
              {copy.nav.services}
            </Link>
            <Link
              href="/#hours"
              className="inline-flex items-center min-h-[44px] hover:text-white transition-colors"
            >
              {copy.nav.timings}
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center min-h-[44px] hover:text-white transition-colors"
            >
              {copy.nav.contact}
            </Link>
            <Link
              href="/admin/login"
              className="inline-flex items-center min-h-[44px] text-[#E8F5F1]/75 hover:text-white transition-colors"
            >
              {copy.footer.adminLink}
            </Link>
          </div>
        </div>

        <div className="border-t border-[#0B4F6C] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#E8F5F1]/75">
          <p className="max-w-3xl leading-relaxed">{copy.footer.disclaimer}</p>
          <p className="shrink-0">
            © {new Date().getFullYear()} {settings.kendra_name}
          </p>
        </div>
      </div>
    </footer>
  );
}
