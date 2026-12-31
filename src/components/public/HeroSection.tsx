"use client";

import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/kendra-status";
import {
  getCopy,
  getLocalizedService,
  getLocalizedSettings,
} from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { BackgroundHumanAnimation } from "@/components/landing/BackgroundHumanAnimation";
import type { Service, SiteSettings, WeeklyHour } from "@/types/database";
import { LiveStatusBadge, useLocalizedKendraStatus } from "./LiveStatusBadge";

interface HeroSectionProps {
  settings: SiteSettings;
  weeklyHours: WeeklyHour[];
  featuredServices: Service[];
}

export function HeroSection({
  settings,
  weeklyHours,
  featuredServices,
}: HeroSectionProps) {
  const { locale } = useLanguage();
  const copy = getCopy(locale);
  const localizedSettings = getLocalizedSettings(settings, locale);
  const status = useLocalizedKendraStatus(settings, weeklyHours);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `${copy.enquiry.whatsappPrefix} ${settings.kendra_name}`
  );

  return (
    <section className="relative bg-[#F7FBF9] border-b border-[#DCE8E3] overflow-hidden">
      {/* Background Human Animation Layer */}
      <BackgroundHumanAnimation />

      {/* Soft gradient scrim for strong text contrast on the left while keeping the right/center animation clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/94 via-[#F7FBF9]/82 to-[#F7FBF9]/55 lg:bg-gradient-to-r lg:from-white/96 lg:via-white/88 lg:via-45% lg:to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-36 xl:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
          <div className="lg:col-span-6 xl:col-span-7 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F5F1]/95 border border-[#008C7A]/25 px-3 py-1 text-xs font-semibold text-[#073B4C] max-w-full">
              <Sparkles className="h-3.5 w-3.5 text-[#008C7A] shrink-0" aria-hidden="true" />
              <span className="truncate">{copy.hero.badgePrefix}</span>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#073B4C] leading-snug">
                {settings.kendra_name}
              </h1>
              <p className="text-sm sm:text-lg text-[#102A33]/85 max-w-2xl leading-relaxed">
                {localizedSettings.tagline}. {copy.hero.visitPrompt}{" "}
                <span className="font-semibold text-[#073B4C]">
                  {localizedSettings.place}
                </span>
                .
              </p>
            </div>

            {featuredServices.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6B72]">
                  {copy.hero.popularServices}
                </p>
                <div className="flex flex-wrap gap-2">
                  {featuredServices.slice(0, 6).map((service) => {
                    const locService = getLocalizedService(service, locale);
                    return (
                      <Link
                        key={service.id}
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center rounded-lg bg-white/95 hover:bg-[#E8F5F1] hover:text-[#073B4C] border border-[#DCE8E3] hover:border-[#008C7A]/40 px-3 min-h-[36px] text-xs sm:text-sm font-medium text-[#102A33] transition-colors shadow-2xs"
                      >
                        {locService.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B4C] px-5 min-h-[44px] text-sm font-semibold text-white shadow-xs hover:bg-[#0B4F6C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#008C7A] focus:ring-offset-2"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {copy.services.callLabel} {settings.phone}
                </span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#008C7A] bg-white/95 px-5 min-h-[44px] text-sm font-semibold text-[#008C7A] hover:bg-[#E8F5F1] transition-colors focus:outline-none focus:ring-2 focus:ring-[#008C7A] focus:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.nav.whatsapp}</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/80 sm:bg-transparent px-4 min-h-[44px] text-sm font-semibold text-[#073B4C] hover:text-[#008C7A] hover:bg-[#E8F5F1] sm:hover:bg-white/60 transition-colors"
              >
                <span>{copy.hero.viewServices}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <p className="text-xs text-[#5B6B72] leading-relaxed">
              {copy.hero.disclaimer}
            </p>
          </div>

          <div className="lg:col-span-6 xl:col-span-5">
            <div className="rounded-2xl border border-[#DCE8E3] bg-white/92 backdrop-blur-xs p-5 sm:p-7 space-y-4 sm:space-y-5 shadow-sm">
              <div className="flex flex-col min-[380px]:flex-row min-[380px]:items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6B72]">
                    {copy.hero.todaysTiming}
                  </p>
                  <h2 className="text-base sm:text-lg font-bold text-[#073B4C] mt-1">
                    {status.todayTimingText}
                  </h2>
                  {status.todayBreakText && (
                    <p className="text-xs font-medium text-[#9A3412] mt-1">
                      {status.todayBreakText}
                    </p>
                  )}
                </div>
                <div className="shrink-0">
                  <LiveStatusBadge
                    settings={settings}
                    weeklyHours={weeklyHours}
                    showReason
                  />
                </div>
              </div>

              <div className="border-t border-[#DCE8E3] pt-4 text-sm text-[#102A33]">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="h-4 w-4 text-[#008C7A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">
                    {localizedSettings.address}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 pt-1">
                <a
                  href="#hours"
                  className="inline-flex items-center justify-center rounded-xl bg-[#F7FBF9] border border-[#DCE8E3] px-3.5 min-h-[44px] text-xs font-semibold text-[#073B4C] hover:bg-[#E8F5F1] transition-colors text-center"
                >
                  {copy.hero.viewFullWeek}
                </a>
                <a
                  href={settings.google_maps_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-[#E8F5F1] border border-[#008C7A]/30 px-3.5 min-h-[44px] text-xs font-semibold text-[#073B4C] hover:bg-[#008C7A] hover:text-white transition-colors text-center"
                >
                  {copy.hero.getDirections}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
