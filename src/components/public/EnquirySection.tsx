"use client";

import { useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/kendra-status";
import { enquirySchema } from "@/lib/validations";
import { getCopy, getLocalizedService } from "@/lib/i18n";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useToast } from "@/components/ui/ToastProvider";
import type { Service, SiteSettings } from "@/types/database";

interface EnquirySectionProps {
  settings: SiteSettings;
  services: Service[];
  selectedServiceName: string;
  onSelectServiceName: (name: string) => void;
}

export function EnquirySection({
  settings,
  services,
  selectedServiceName,
  onSelectServiceName,
}: EnquirySectionProps) {
  const { locale } = useLanguage();
  const copy = getCopy(locale);
  const { showToast } = useToast();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const serviceName = selectedServiceName || services[0]?.name || "General Enquiry";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const matchedService = services.find((s) => s.name === serviceName);
    const parsed = enquirySchema.safeParse({
      name,
      phone,
      service_id: matchedService?.id ?? null,
      service_name: serviceName,
      message,
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          if (key === "name") fieldErrors[key] = copy.enquiry.validationName;
          else if (key === "phone") fieldErrors[key] = copy.enquiry.validationPhone;
          else if (key === "service_name") fieldErrors[key] = copy.enquiry.validationService;
          else fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await res.json().catch(() => ({}))) as {
        saved?: boolean;
        error?: string;
      };

      if (!res.ok) {
        showToast(data.error || copy.enquiry.toastError, "error");
        setSubmitting(false);
        return;
      }

      const displayService = matchedService
        ? getLocalizedService(matchedService, locale).name
        : parsed.data.service_name === "General Enquiry"
          ? copy.enquiry.generalOption
          : parsed.data.service_name;

      const whatsappMessage = [
        `${copy.enquiry.whatsappPrefix} ${settings.kendra_name},`,
        `${copy.enquiry.whatsappName}: ${parsed.data.name}`,
        `${copy.enquiry.whatsappPhone}: ${parsed.data.phone}`,
        `${copy.enquiry.whatsappService}: ${displayService}`,
        parsed.data.message ? `${copy.enquiry.whatsappMessage}: ${parsed.data.message}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      const url = buildWhatsAppUrl(settings.whatsapp_number, whatsappMessage);
      window.open(url, "_blank", "noopener,noreferrer");

      showToast(
        data.saved ? copy.enquiry.toastSaved : copy.enquiry.toastOpened,
        "success"
      );

      setName("");
      setPhone("");
      setMessage("");
    } catch {
      showToast(copy.enquiry.toastError, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="enquiry" className="py-10 sm:py-16 bg-[#F7FBF9]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#DCE8E3] bg-white p-5 sm:p-8 shadow-xs">
          <div className="space-y-2 mb-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E8F5F1] border border-[#008C7A]/25 px-3 py-1 text-xs font-semibold text-[#073B4C]">
              <MessageCircle className="h-3.5 w-3.5 text-[#008C7A] shrink-0" aria-hidden="true" />
              <span>{copy.enquiry.badge}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#073B4C]">
              {copy.enquiry.title}
            </h2>
            <p className="text-sm text-[#5B6B72] leading-relaxed">
              {copy.enquiry.subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="enquiry-name"
                  className="block text-sm font-medium text-[#102A33] mb-1.5"
                >
                  {copy.enquiry.nameLabel} <span className="text-red-600">*</span>
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.enquiry.namePlaceholder}
                  className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm text-[#102A33] focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="enquiry-phone"
                  className="block text-sm font-medium text-[#102A33] mb-1.5"
                >
                  {copy.enquiry.phoneLabel} <span className="text-red-600">*</span>
                </label>
                <input
                  id="enquiry-phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={copy.enquiry.phonePlaceholder}
                  className="w-full rounded-xl border border-[#DCE8E3] px-3.5 min-h-[44px] text-base sm:text-sm text-[#102A33] focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="enquiry-service"
                className="block text-sm font-medium text-[#102A33] mb-1.5"
              >
                {copy.enquiry.serviceLabel} <span className="text-red-600">*</span>
              </label>
              <select
                id="enquiry-service"
                value={serviceName}
                onChange={(e) => onSelectServiceName(e.target.value)}
                className="w-full rounded-xl border border-[#DCE8E3] bg-white px-3.5 min-h-[44px] text-base sm:text-sm text-[#102A33] focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              >
                {services.map((service) => {
                  const loc = getLocalizedService(service, locale);
                  return (
                    <option key={service.id} value={service.name}>
                      {loc.name}
                    </option>
                  );
                })}
                <option value="General Enquiry">{copy.enquiry.generalOption}</option>
              </select>
              {errors.service_name && (
                <p className="mt-1 text-xs text-red-600">{errors.service_name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="enquiry-message"
                className="block text-sm font-medium text-[#102A33] mb-1.5"
              >
                {copy.enquiry.messageLabel}
              </label>
              <textarea
                id="enquiry-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={copy.enquiry.messagePlaceholder}
                className="w-full rounded-xl border border-[#DCE8E3] px-3.5 py-2.5 text-base sm:text-sm text-[#102A33] focus:border-[#008C7A] focus:outline-none focus:ring-2 focus:ring-[#008C7A]/20"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-600">{errors.message}</p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <p className="text-xs text-[#5B6B72] leading-relaxed">
                {copy.enquiry.savedNote}
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#073B4C] px-6 min-h-[44px] text-sm font-semibold text-white hover:bg-[#0B4F6C] disabled:opacity-60 transition-colors focus:outline-none focus:ring-2 focus:ring-[#008C7A] focus:ring-offset-2 shrink-0"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {submitting ? copy.enquiry.submittingBtn : copy.enquiry.submitBtn}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
