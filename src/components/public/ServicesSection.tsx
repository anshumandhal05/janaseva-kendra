"use client";

import { useMemo, useState } from "react";
import { Check, Clock, FileText, MessageCircle, Search } from "lucide-react";
import { formatINR } from "@/lib/kendra-status";
import { getCopy } from "@/lib/i18n";
import { ServiceImage } from "@/components/ui/ServiceImage";
import type { Service } from "@/types/database";
import { ServiceDetailModal } from "./ServiceDetailModal";

interface ServicesSectionProps {
  services: Service[];
  onSelectServiceForEnquiry?: (serviceName: string) => void;
}

export function ServicesSection({
  services,
  onSelectServiceForEnquiry,
}: ServicesSectionProps) {
  const copy = getCopy();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeService, setActiveService] = useState<Service | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(services.map((s) => s.category)));
    return ["All", ...unique];
  }, [services]);

  const filteredServices = useMemo(() => {
    const q = search.trim().toLowerCase();
    return services.filter((service) => {
      const matchesCategory =
        selectedCategory === "All" || service.category === selectedCategory;
      const matchesQuery =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.short_description.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [services, search, selectedCategory]);

  const scrollToEnquiry = (service: Service) => {
    setActiveService(null);
    onSelectServiceForEnquiry?.(service.name);
    const enquiryEl = document.getElementById("enquiry");
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-10 sm:py-16 bg-[#F7FBF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2 mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#073B4C]">
            {copy.services.title}
          </h2>
          <p className="text-sm sm:text-base text-[#5B6B72]">
            {copy.services.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-3.5 sm:gap-4 mb-6 sm:mb-8">
          <div className="relative w-full md:max-w-md">
            <Search
              className="h-4 w-4 text-[#5B6B72] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={copy.services.searchPlaceholder}
              aria-label="Search services"
              className="w-full rounded-xl border border-[#DCE8E3] bg-white pl-10 pr-4 min-h-[44px] text-base sm:text-sm text-[#102A33] placeholder:text-[#5B6B72]/70 focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 min-h-[40px] text-xs sm:text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#008C7A] ${
                    isSelected
                      ? "bg-[#073B4C] text-white shadow-xs"
                      : "bg-white text-[#102A33] border border-[#DCE8E3] hover:bg-[#E8F5F1] hover:border-[#008C7A]/30"
                  }`}
                >
                  {category === "All" ? copy.services.allCategories : category}
                </button>
              );
            })}
          </div>
        </div>

        {filteredServices.length === 0 ? (
          <div className="rounded-2xl border border-[#DCE8E3] bg-white p-8 sm:p-10 text-center space-y-3">
            <FileText className="h-10 w-10 text-[#5B6B72] mx-auto" aria-hidden="true" />
            <h3 className="text-lg font-semibold text-[#073B4C]">
              {copy.services.emptyTitle}
            </h3>
            <p className="text-sm text-[#5B6B72] max-w-md mx-auto">
              {copy.services.emptyDescription}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="inline-flex items-center justify-center rounded-xl bg-[#073B4C] px-5 min-h-[44px] text-sm font-semibold text-white hover:bg-[#0B4F6C] transition-colors"
            >
              {copy.services.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#DCE8E3] bg-white overflow-hidden shadow-xs hover:shadow-md hover:border-[#008C7A]/50 transition-all"
              >
                <div>
                  <div className="relative">
                    <ServiceImage
                      imageUrl={service.image_url}
                      imageAlt={service.image_alt}
                      serviceName={service.name}
                      iconName={service.icon}
                    />
                    <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 flex-wrap justify-end">
                      {service.is_featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF1E6]/95 border border-[#F58220]/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#9A3412] shadow-xs">
                          <Check className="h-3 w-3 text-[#F58220]" aria-hidden="true" />
                          Popular
                        </span>
                      )}
                      <span className="inline-block rounded-full bg-white/95 border border-[#DCE8E3] px-2.5 py-0.5 text-[11px] font-semibold text-[#073B4C] shadow-xs">
                        {service.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 pb-0">
                    <h3 className="text-base sm:text-lg font-bold text-[#073B4C] leading-snug">
                      {service.name}
                    </h3>
                    <p className="text-sm text-[#5B6B72] mt-1.5 leading-relaxed line-clamp-2">
                      {service.short_description}
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 pt-4 mt-4 border-t border-[#DCE8E3]/70 space-y-3">
                  <div className="flex flex-col min-[340px]:flex-row min-[340px]:items-baseline justify-between gap-1.5">
                    <div>
                      <span className="text-lg font-bold text-[#073B4C]">
                        {formatINR(service.price)}
                      </span>
                      {service.price_note && (
                        <span className="block text-[11px] text-[#5B6B72] leading-tight mt-0.5">
                          {service.price_note}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs font-medium text-[#5B6B72] shrink-0">
                      <Clock className="h-3.5 w-3.5 text-[#008C7A] shrink-0" aria-hidden="true" />
                      <span>{service.processing_time}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 min-[360px]:grid-cols-5 gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveService(service)}
                      className="min-[360px]:col-span-3 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#008C7A] bg-[#E8F5F1]/60 px-3 min-h-[44px] text-xs sm:text-sm font-semibold text-[#073B4C] hover:bg-[#073B4C] hover:text-white hover:border-[#073B4C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#008C7A]"
                    >
                      <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {copy.services.viewDocuments} ({service.required_documents.length})
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToEnquiry(service)}
                      className="min-[360px]:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F7FBF9] hover:bg-[#008C7A] hover:text-white border border-[#DCE8E3] px-3 min-h-[44px] text-xs sm:text-sm font-semibold text-[#073B4C] transition-colors focus:outline-none focus:ring-2 focus:ring-[#008C7A]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Enquire</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <ServiceDetailModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onEnquire={scrollToEnquiry}
      />
    </section>
  );
}
