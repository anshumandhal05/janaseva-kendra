"use client";

import { FileCheck, IndianRupee, MessageCircle, ShieldCheck } from "lucide-react";
import { getCopy } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";

const REASON_ICONS = [FileCheck, IndianRupee, ShieldCheck, MessageCircle];

export function WhyChooseUsSection() {
  const { locale } = useLanguage();
  const copy = getCopy(locale);

  return (
    <section className="py-12 sm:py-16 bg-[#F7FBF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2 mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#073B4C]">
            {copy.whyChooseUs.title}
          </h2>
          <p className="text-sm sm:text-base text-[#5B6B72] leading-relaxed">
            {copy.whyChooseUs.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {copy.whyChooseUs.reasons.map((reason, index) => {
            const Icon = REASON_ICONS[index] ?? ShieldCheck;
            return (
              <div
                key={reason.title}
                className="rounded-2xl border border-[#DCE8E3] bg-white p-5 sm:p-6 space-y-3 shadow-xs"
              >
                <div className="h-10 w-10 rounded-xl bg-[#EAF7EE] border border-[#35B558]/30 text-[#008C7A] flex items-center justify-center">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#073B4C]">{reason.title}</h3>
                <p className="text-sm text-[#5B6B72] leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
