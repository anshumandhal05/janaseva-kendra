"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  MessageCircle,
  X,
} from "lucide-react";
import { formatINR } from "@/lib/kendra-status";
import { getCopy, getLocalizedService } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ServiceImage } from "@/components/ui/ServiceImage";
import type { Service } from "@/types/database";

interface ServiceDetailModalProps {
  service: Service | null;
  onClose: () => void;
  onEnquire: (service: Service) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onEnquire,
}: ServiceDetailModalProps) {
  const { locale } = useLanguage();
  const copy = getCopy(locale);

  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  const loc = getLocalizedService(service, locale);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-[55] flex items-end sm:items-center justify-center bg-[#073B4C]/60 backdrop-blur-xs p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-2xl sm:rounded-2xl border border-[#DCE8E3] shadow-xl max-w-2xl w-full max-h-[92dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-white border-b border-[#DCE8E3] px-4 sm:px-6 py-4 flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <span className="inline-block rounded-full bg-[#E8F5F1] px-2.5 py-0.5 text-xs font-semibold text-[#073B4C] mb-1">
              {loc.category}
            </span>
            <h3
              id="service-modal-title"
              className="text-base sm:text-xl font-bold text-[#073B4C] leading-snug"
            >
              {loc.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="rounded-xl min-h-[44px] min-w-[44px] flex items-center justify-center text-[#5B6B72] hover:bg-[#E8F5F1] hover:text-[#073B4C] focus:outline-none focus:ring-2 focus:ring-[#008C7A] shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto flex-1">
          <div className="rounded-xl overflow-hidden border border-[#DCE8E3]">
            <ServiceImage
              imageUrl={service.image_url}
              imageAlt={loc.image_alt}
              serviceName={loc.name}
              iconName={service.icon}
              priority
              className="!aspect-[16/9] max-h-[185px] sm:max-h-[225px]"
            />
          </div>

          <p className="text-sm sm:text-base text-[#102A33] leading-relaxed">
            {loc.full_description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-xl bg-[#E8F5F1]/70 border border-[#008C7A]/25 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#008C7A]">
                {copy.services.serviceCharge}
              </p>
              <p className="text-2xl font-bold text-[#073B4C] mt-1">
                {formatINR(service.price)}
              </p>
              {loc.price_note && (
                <p className="text-xs text-[#5B6B72] mt-1">{loc.price_note}</p>
              )}
            </div>
            <div className="rounded-xl bg-[#F7FBF9] border border-[#DCE8E3] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6B72]">
                {copy.services.processingTime}
              </p>
              <div className="flex items-center gap-2 mt-1.5 text-[#073B4C] font-semibold text-sm sm:text-base">
                <Clock className="h-4 w-4 text-[#008C7A] shrink-0" aria-hidden="true" />
                <span>{loc.processing_time}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#073B4C]">
              {copy.services.requiredDocuments}
            </h4>
            <ul className="space-y-2">
              {loc.required_documents.map((doc, idx) => (
                <li
                  key={`${doc}-${idx}`}
                  className="flex items-start gap-2.5 text-sm text-[#102A33] bg-[#F7FBF9] rounded-xl px-3.5 py-2.5 border border-[#DCE8E3] leading-relaxed"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-[#35B558] shrink-0 mt-0.5"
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
        </div>

        <div className="bg-white border-t border-[#DCE8E3] px-4 sm:px-6 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center justify-center sm:justify-start gap-1.5 min-h-[44px] text-sm font-semibold text-[#0B4F6C] hover:text-[#073B4C]"
          >
            <span>{copy.services.openFullPage}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => onEnquire(service)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B4C] px-5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#0B4F6C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#008C7A] focus:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{copy.services.enquireService}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
