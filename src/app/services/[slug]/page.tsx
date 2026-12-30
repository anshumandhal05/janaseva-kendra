import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Info,
  MessageCircle,
  Phone,
} from "lucide-react";
import { getPublicServiceBySlug } from "@/lib/data";
import { buildWhatsAppUrl, formatINR } from "@/lib/kendra-status";
import { ServiceImage } from "@/components/ui/ServiceImage";
import { SetupBanner } from "@/components/public/SetupBanner";
import { SiteHeader } from "@/components/public/SiteHeader";
import { NoticeBanner } from "@/components/public/NoticeBanner";
import { SiteFooter } from "@/components/public/SiteFooter";
import { MobileActionBar } from "@/components/public/MobileActionBar";

export const dynamic = "force-dynamic";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPublicServiceBySlug(slug);
  if (!data.service || !data.settings) {
    return { title: "Service Details" };
  }
  return {
    title: `${data.service.name} — ${data.settings.kendra_name}`,
    description: data.service.short_description,
    openGraph: data.service.image_url
      ? { images: [{ url: data.service.image_url, alt: data.service.image_alt || data.service.name }] }
      : undefined,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const data = await getPublicServiceBySlug(slug);

  if (!data.configured) {
    return <SetupBanner mode="missing-env" />;
  }

  if (data.error) {
    return <SetupBanner mode="db-error" errorMessage={data.error} />;
  }

  if (!data.settings) {
    return <SetupBanner mode="missing-data" />;
  }

  if (!data.service) {
    notFound();
  }

  const service = data.service;
  const settings = data.settings;
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hello ${settings.kendra_name}, I would like to enquire about "${service.name}".`
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FBF9]">
      <SiteHeader settings={settings} weeklyHours={data.weeklyHours} />
      <NoticeBanner settings={settings} />

      <main className="flex-1 py-6 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
          <Link
            href="/#services"
            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#073B4C] hover:text-[#008C7A]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to all services</span>
          </Link>

          <article className="rounded-2xl border border-[#DCE8E3] bg-white overflow-hidden shadow-xs">
            <ServiceImage
              imageUrl={service.image_url}
              imageAlt={service.image_alt}
              serviceName={service.name}
              iconName={service.icon}
              priority
              className="max-h-[380px]"
            />

            <div className="p-5 sm:p-8 space-y-6 sm:space-y-7">
              <div>
                <span className="inline-block rounded-full bg-[#E8F5F1] px-3 py-0.5 text-xs font-semibold text-[#073B4C] mb-2">
                  {service.category}
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#073B4C]">
                  {service.name}
                </h1>
              </div>

              <p className="text-base text-[#102A33] leading-relaxed">
                {service.full_description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#E8F5F1]/70 border border-[#008C7A]/25 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#008C7A]">
                    Service Charge
                  </p>
                  <p className="text-3xl font-bold text-[#073B4C] mt-1">
                    {formatINR(service.price)}
                  </p>
                  {service.price_note && (
                    <p className="text-xs text-[#5B6B72] mt-1">{service.price_note}</p>
                  )}
                </div>

                <div className="rounded-xl bg-[#F7FBF9] border border-[#DCE8E3] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5B6B72]">
                    Estimated Processing Time
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-[#073B4C] font-semibold">
                    <Clock className="h-5 w-5 text-[#008C7A] shrink-0" aria-hidden="true" />
                    <span>{service.processing_time}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="text-base font-bold uppercase tracking-wider text-[#073B4C]">
                  Required Documents Checklist
                </h2>
                <ul className="space-y-2.5">
                  {service.required_documents.map((doc, idx) => (
                    <li
                      key={`${doc}-${idx}`}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#102A33] bg-[#F7FBF9] rounded-xl px-4 py-3 border border-[#DCE8E3]"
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

              {service.important_notes && (
                <div className="rounded-xl bg-[#FFF1E6] border border-[#F58220]/35 p-4 flex items-start gap-3">
                  <Info className="h-5 w-5 text-[#F58220] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#9A3412]">
                      Important Notes
                    </p>
                    <p className="text-sm text-[#102A33] mt-1 leading-relaxed">
                      {service.important_notes}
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
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE8E3] bg-white px-5 min-h-[44px] text-sm font-semibold text-[#073B4C] hover:bg-[#E8F5F1] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#008C7A] shrink-0" aria-hidden="true" />
                  <span>Call {settings.phone}</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </main>

      <SiteFooter settings={settings} />
      <MobileActionBar settings={settings} />
    </div>
  );
}
