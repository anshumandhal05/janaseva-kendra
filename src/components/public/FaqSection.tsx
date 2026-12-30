"use client";

import { HelpCircle } from "lucide-react";
import { getCopy } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function FaqSection() {
  const { locale } = useLanguage();
  const copy = getCopy(locale);

  return (
    <section id="faq" className="py-12 sm:py-16 bg-[#F7FBF9] border-t border-[#DCE8E3]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 mb-8">
          <HelpCircle className="h-6 w-6 text-[#008C7A] shrink-0" aria-hidden="true" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#073B4C]">
            {copy.faq.title}
          </h2>
        </div>

        <div className="space-y-3">
          {copy.faq.items.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-[#DCE8E3] bg-white p-5 open:border-[#008C7A]/50 transition-colors"
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-[#073B4C] text-sm sm:text-base leading-relaxed focus:outline-none">
                <span>{item.q}</span>
                <span className="text-[#008C7A] text-lg leading-none group-open:rotate-45 transition-transform shrink-0">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-[#5B6B72] leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
