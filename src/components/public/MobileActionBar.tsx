"use client";

import { MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/kendra-status";
import { getCopy } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { SiteSettings } from "@/types/database";

interface MobileActionBarProps {
  settings: SiteSettings;
}

export function MobileActionBar({ settings }: MobileActionBarProps) {
  const { locale } = useLanguage();
  const copy = getCopy(locale);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `${copy.enquiry.whatsappPrefix} ${settings.kendra_name}`
  );

  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={copy.nav.whatsapp}
        className="hidden sm:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2 rounded-full bg-[#008C7A] px-4 min-h-[44px] text-sm font-semibold text-white shadow-lg hover:bg-[#073B4C] transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#008C7A] focus:ring-offset-2"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>{copy.nav.whatsapp}</span>
      </a>

      {/* Mobile Sticky Bottom Call / WhatsApp Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-[#DCE8E3] px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-lg">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={`tel:${settings.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE8E3] bg-white min-h-[44px] text-sm font-semibold text-[#073B4C] active:bg-[#E8F5F1]"
          >
            <Phone className="h-4 w-4 text-[#008C7A] shrink-0" aria-hidden="true" />
            <span>{copy.nav.callNow}</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B4C] min-h-[44px] text-sm font-semibold text-white active:bg-[#0B4F6C]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.nav.whatsapp}</span>
          </a>
        </div>
      </div>
    </>
  );
}
