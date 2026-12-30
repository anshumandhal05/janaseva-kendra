"use client";

import { CheckSquare, FileUp, FolderCheck, SearchCheck } from "lucide-react";
import { getCopy } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";

const STEP_ICONS = [SearchCheck, FolderCheck, FileUp, CheckSquare];

export function HowItWorksSection() {
  const { locale } = useLanguage();
  const copy = getCopy(locale);

  return (
    <section id="how-it-works" className="py-12 sm:py-16 bg-white border-y border-[#DCE8E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2 mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#073B4C]">
            {copy.howItWorks.title}
          </h2>
          <p className="text-sm sm:text-base text-[#5B6B72] leading-relaxed">
            {copy.howItWorks.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {copy.howItWorks.steps.map((step, index) => {
            const Icon = STEP_ICONS[index] ?? CheckSquare;
            return (
              <div
                key={step.title}
                className="relative rounded-2xl border border-[#DCE8E3] bg-[#F7FBF9] p-5 sm:p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="h-10 w-10 rounded-xl bg-[#073B4C] text-white flex items-center justify-center">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#008C7A] bg-[#E8F5F1] border border-[#008C7A]/25 rounded-full px-2.5 py-0.5">
                    {copy.howItWorks.stepLabel} {index + 1}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#073B4C]">{step.title}</h3>
                <p className="text-sm text-[#5B6B72] leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
