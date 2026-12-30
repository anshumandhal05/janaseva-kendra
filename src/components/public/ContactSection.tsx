"use client";

import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/kendra-status";
import { getCopy, getLocalizedSettings } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { SiteSettings } from "@/types/database";

interface ContactSectionProps {
  settings: SiteSettings;
}

export function ContactSection({ settings }: ContactSectionProps) {
  const { locale } = useLanguage();
  const copy = getCopy(locale);
  const localized = getLocalizedSettings(settings, locale);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `${copy.enquiry.whatsappPrefix} ${settings.kendra_name}`
  );

  return (
    <section id="contact" className="py-12 sm:py-16 bg-white border-t border-[#DCE8E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2 mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#073B4C]">
            {copy.contact.title}
          </h2>
          <p className="text-sm sm:text-base text-[#5B6B72] leading-relaxed">
            {copy.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <div className="rounded-2xl border border-[#DCE8E3] bg-[#F7FBF9] p-5 space-y-2">
            <div className="h-9 w-9 rounded-lg bg-[#E8F5F1] border border-[#008C7A]/25 text-[#008C7A] flex items-center justify-center">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="text-sm font-bold text-[#073B4C]">{copy.contact.address}</h3>
            <p className="text-sm text-[#5B6B72] leading-relaxed">{localized.address}</p>
            <a
              href={settings.google_maps_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] text-xs font-semibold text-[#008C7A] hover:underline"
            >
              <span>{copy.contact.openMaps}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="rounded-2xl border border-[#DCE8E3] bg-[#F7FBF9] p-5 space-y-2">
            <div className="h-9 w-9 rounded-lg bg-[#E8F5F1] border border-[#008C7A]/25 text-[#008C7A] flex items-center justify-center">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="text-sm font-bold text-[#073B4C]">{copy.contact.phone}</h3>
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center min-h-[44px] text-sm font-medium text-[#0B4F6C] hover:underline"
            >
              {settings.phone}
            </a>
            <p className="text-xs text-[#5B6B72]">{copy.contact.phoneHint}</p>
          </div>

          <div className="rounded-2xl border border-[#DCE8E3] bg-[#F7FBF9] p-5 space-y-2">
            <div className="h-9 w-9 rounded-lg bg-[#EAF7EE] border border-[#35B558]/30 text-[#008C7A] flex items-center justify-center">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="text-sm font-bold text-[#073B4C]">{copy.contact.whatsapp}</h3>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] text-sm font-medium text-[#008C7A] hover:underline"
            >
              <span>{copy.contact.whatsappAction}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <p className="text-xs text-[#5B6B72]">{copy.contact.whatsappHint}</p>
          </div>

          <div className="rounded-2xl border border-[#DCE8E3] bg-[#F7FBF9] p-5 space-y-2">
            <div className="h-9 w-9 rounded-lg bg-[#E8F5F1] border border-[#008C7A]/25 text-[#008C7A] flex items-center justify-center">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="text-sm font-bold text-[#073B4C]">{copy.contact.email}</h3>
            <a
              href={`mailto:${settings.email}`}
              className="inline-flex items-center min-h-[44px] text-sm font-medium text-[#0B4F6C] hover:underline break-all"
            >
              {settings.email}
            </a>
            <p className="text-xs text-[#5B6B72]">{copy.contact.emailHint}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
