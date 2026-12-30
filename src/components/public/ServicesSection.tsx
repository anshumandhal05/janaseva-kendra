"use client";

import { useMemo, useState } from "react";
import { FileText, Search } from "lucide-react";
import { getCopy, getLocalizedService } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { Service } from "@/types/database";
import { ServiceCard } from "./ServiceCard";
import { ServiceDetailModal } from "./ServiceDetailModal";

interface ServicesSectionProps {
  services: Service[];
  onSelectServiceForEnquiry?: (serviceName: string) => void;
}

export function ServicesSection({
  services,
  onSelectServiceForEnquiry,
}: ServicesSectionProps) {
  const { locale } = useLanguage();
  const copy = getCopy(locale);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeService, setActiveService] = useState<Service | null>(null);

  const localizedServices = useMemo(
    () =>
      services.map((s) => ({
        raw: s,
        loc: getLocalizedService(s, locale),
      })),
    [services, locale]
  );

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(localizedServices.map((item) => item.loc.category))
    );
    return ["All", ...unique];
  }, [localizedServices]);

  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : "All";

  const filteredServices = useMemo(() => {
    const q = search.trim().toLowerCase();
    return localizedServices.filter(({ raw, loc }) => {
      const matchesCategory =
        activeCategory === "All" || loc.category === activeCategory;
      const matchesQuery =
        !q ||
        loc.name.toLowerCase().includes(q) ||
        loc.short_description.toLowerCase().includes(q) ||
        loc.category.toLowerCase().includes(q) ||
        raw.name.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [localizedServices, search, activeCategory]);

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
          <p className="text-sm sm:text-base text-[#5B6B72] leading-relaxed">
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
              aria-label={copy.services.searchPlaceholder}
              className="w-full rounded-xl border border-[#DCE8E3] bg-white pl-10 pr-4 min-h-[44px] text-base sm:text-sm text-[#102A33] placeholder:text-[#5B6B72]/70 focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
            />
          </div>

          <div
            role="tablist"
            aria-label={copy.services.allCategories}
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
            {filteredServices.map(({ raw, loc }) => (
              <ServiceCard
                key={raw.id}
                rawService={raw}
                localizedService={loc}
                labels={{
                  popular: copy.services.popular,
                  viewDocuments: copy.services.viewDocuments,
                  enquire: copy.services.enquire,
                }}
                onViewDocuments={setActiveService}
                onEnquire={scrollToEnquiry}
              />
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
