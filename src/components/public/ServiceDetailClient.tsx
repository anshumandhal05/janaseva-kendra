"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Info,
  MessageCircle,
  Phone,
} from "lucide-react";
import { buildWhatsAppUrl, formatINR } from "@/lib/kendra-status";
import { getCopy, getLocalizedService } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ServiceImage } from "@/components/ui/ServiceImage";
import type { Service, SiteSettings } from "@/types/database";

interface ServiceDetailClientProps {
  service: Service;
  settings: SiteSettings;
}

export function ServiceDetailClient({
  service,
  settings,
}: ServiceDetailClientProps) {
  const { locale } = useLanguage();
  const copy = getCopy(locale);
  const loc = getLocalizedService(service, locale);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `${copy.enquiry.whatsappPrefix} ${settings.kendra_name}, ${copy.enquiry.whatsappService}: "${loc.name}".`
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
      <Link
        href="/#services"
        className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#073B4C] hover:text-[#008C7A]"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{copy.services.backToServices}</span>
      </Link>

      <article className="rounded-2xl border border-[#DCE8E3] bg-white overflow-hidden shadow-xs">
        <ServiceImage
          imageUrl={service.image_url}
          imageAlt={loc.image_alt}
          serviceName={loc.name}
          iconName={service.icon}
          priority
          className="!aspect-[16/9] max-h-[200px] sm:max-h-[260px]"
        />

        <div className="p-5 sm:p-8 space-y-6 sm:space-y-7">
          <div>
            <span className="inline-block rounded-full bg-[#E8F5F1] px-3 py-0.5 text-xs font-semibold text-[#073B4C] mb-2">
              {loc.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#073B4C] leading-snug">
              {loc.name}
            </h1>
          </div>

          <p className="text-base text-[#102A33] leading-relaxed">
            {loc.full_description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#E8F5F1]/70 border border-[#008C7A]/25 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#008C7A]">
                {copy.services.serviceCharge}
              </p>
              <p className="text-3xl font-bold text-[#073B4C] mt-1">
                {formatINR(service.price)}
              </p>
              {loc.price_note && (
                <p className="text-xs text-[#5B6B72] mt-1">{loc.price_note}</p>
              )}
            </div>

            <div className="rounded-xl bg-[#F7FBF9] border border-[#DCE8E3] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6B72]">
                {copy.services.estimatedProcessingTime}
              </p>
              <div className="flex items-center gap-2 mt-2 text-[#073B4C] font-semibold">
                <Clock className="h-5 w-5 text-[#008C7A] shrink-0" aria-hidden="true" />
                <span>{loc.processing_time}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-bold uppercase tracking-wider text-[#073B4C]">
              {copy.services.requiredDocumentsChecklist}
            </h2>
            <ul className="space-y-2.5">
              {loc.required_documents.map((doc, idx) => (
                <li
                  key={`${doc}-${idx}`}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#102A33] bg-[#F7FBF9] rounded-xl px-4 py-3 border border-[#DCE8E3] leading-relaxed"
                >
                  <CheckCircle2
                    className="h-5 w-5 text-[#35B558] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          {loc.important_notes && (
            <div className="rounded-xl bg-[#FFF1E6] border border-[#F58220]/35 p-4 flex items-start gap-3">
              <Info className="h-5 w-5 text-[#F58220] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#9A3412]">
                  {copy.services.importantNotes}
                </p>
                <p className="text-sm text-[#102A33] mt-1 leading-relaxed">
                  {loc.important_notes}
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-2 border-t border-[#DCE8E3]">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B4C] px-5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#0B4F6C] transition-colors"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.services.enquireWhatsapp}</span>
            </a>
            <a
              href={`tel:${settings.phone.replace(/\s+/g, "")}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE8E3] bg-white px-5 min-h-[44px] text-sm font-semibold text-[#073B4C] hover:bg-[#E8F5F1] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#008C7A] shrink-0" aria-hidden="true" />
              <span>
                {copy.services.callLabel} {settings.phone}
              </span>
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
