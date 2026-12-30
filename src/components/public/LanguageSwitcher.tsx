"use client";

import { SUPPORTED_LOCALES } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Select website language"
      className="inline-flex items-center rounded-xl border border-[#DCE8E3] bg-[#F7FBF9] p-0.5 shrink-0"
    >
      {SUPPORTED_LOCALES.map((item) => {
        const active = locale === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLocale(item.code)}
            aria-pressed={active}
            title={item.nativeLabel}
            className={`rounded-lg px-2 sm:px-2.5 min-h-[34px] text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-[#008C7A] ${
              active
                ? "bg-[#073B4C] text-white shadow-xs"
                : "text-[#102A33] hover:bg-[#E8F5F1]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
