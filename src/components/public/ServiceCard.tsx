"use client";

import Link from "next/link";
import { Check, Clock, FileText, MessageCircle } from "lucide-react";
import { formatINR } from "@/lib/kendra-status";
import { ServiceImage } from "@/components/ui/ServiceImage";
import type { Service } from "@/types/database";

interface ServiceCardLabels {
  popular: string;
  viewDocuments: string;
  enquire: string;
}

interface ServiceCardProps {
  rawService: Service;
  localizedService: Service;
  labels: ServiceCardLabels;
  onViewDocuments: (service: Service) => void;
  onEnquire: (service: Service) => void;
}

export function ServiceCard({
  rawService,
  localizedService,
  labels,
  onViewDocuments,
  onEnquire,
}: ServiceCardProps) {
  const detailHref = `/services/${rawService.slug}`;
  const descriptiveAlt =
    localizedService.image_alt?.trim() ||
    `${localizedService.name} service at Anshuman Communication Janaseva Kendra, Jajpur Road`;

  return (
    <article className="group h-full flex flex-col rounded-2xl border border-[#DCE8E3] bg-white overflow-hidden shadow-xs hover:shadow-md hover:border-[#008C7A]/50 transition-all">
      {/* Consistent 16:10 Image or Branded Placeholder */}
      <div className="relative w-full shrink-0">
        <Link href={detailHref} className="block focus:outline-none">
          <ServiceImage
            imageUrl={rawService.image_url}
            imageAlt={descriptiveAlt}
            serviceName={localizedService.name}
            iconName={rawService.icon}
          />
        </Link>
        <div className="pointer-events-none absolute top-3 right-3 z-10 flex items-center gap-1.5 flex-wrap justify-end max-w-[calc(100%-1.5rem)]">
          {rawService.is_featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1E6]/95 border border-[#F58220]/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#9A3412] shadow-xs whitespace-nowrap">
              <Check className="h-3 w-3 text-[#F58220] shrink-0" aria-hidden="true" />
              <span>{labels.popular}</span>
            </span>
          )}
          <span className="inline-block rounded-full bg-white/95 border border-[#DCE8E3] px-2.5 py-0.5 text-[11px] font-semibold text-[#073B4C] shadow-xs whitespace-nowrap">
            {localizedService.category}
          </span>
        </div>
      </div>

      {/* Uniform Body: Descriptive Link Title + Description */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <h3 className="text-base sm:text-lg font-bold text-[#073B4C] leading-snug line-clamp-2 min-h-[2.75rem] sm:min-h-[3.25rem]">
          <Link
            href={detailHref}
            className="hover:text-[#008C7A] transition-colors focus:outline-none focus:underline"
          >
            {localizedService.name}
          </Link>
        </h3>
        <p className="text-sm text-[#5B6B72] mt-2 leading-relaxed line-clamp-3 min-h-[4.125rem]">
          {localizedService.short_description}
        </p>
      </div>

      {/* Aligned Footer: Divider + Price/Time Row + Full-Width Price Note + Equal Buttons */}
      <div className="mt-auto px-4 sm:px-5 pb-4 sm:pb-5 pt-4 border-t border-[#DCE8E3]/70 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <span className="text-xl font-bold text-[#073B4C] shrink-0">
            {formatINR(rawService.price)}
          </span>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5B6B72] leading-snug">
            <Clock className="h-3.5 w-3.5 text-[#008C7A] shrink-0" aria-hidden="true" />
            <span>{localizedService.processing_time}</span>
          </div>
        </div>

        <p className="text-xs text-[#5B6B72] leading-snug line-clamp-2 min-h-[2.125rem]">
          {localizedService.price_note || "\u00A0"}
        </p>

        <div className="grid grid-cols-1 min-[340px]:grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => onViewDocuments(rawService)}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#008C7A] bg-[#E8F5F1]/60 px-2.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#073B4C] hover:bg-[#073B4C] hover:text-white hover:border-[#073B4C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#008C7A] text-center whitespace-nowrap"
          >
            <FileText className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
            <span>
              {labels.viewDocuments} ({localizedService.required_documents.length})
            </span>
          </button>
          <button
            type="button"
            onClick={() => onEnquire(rawService)}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F7FBF9] hover:bg-[#008C7A] hover:text-white border border-[#DCE8E3] px-2.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#073B4C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#008C7A] text-center whitespace-nowrap"
          >
            <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
            <span>{labels.enquire}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
