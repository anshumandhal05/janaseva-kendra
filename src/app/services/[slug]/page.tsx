import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicServiceBySlug } from "@/lib/data";
import { SetupBanner } from "@/components/public/SetupBanner";
import { SiteHeader } from "@/components/public/SiteHeader";
import { NoticeBanner } from "@/components/public/NoticeBanner";
import { ServiceDetailClient } from "@/components/public/ServiceDetailClient";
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

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FBF9]">
      <SiteHeader settings={data.settings} weeklyHours={data.weeklyHours} />
      <NoticeBanner settings={data.settings} />

      <main className="flex-1 py-6 sm:py-14">
        <ServiceDetailClient service={data.service} settings={data.settings} />
      </main>

      <SiteFooter settings={data.settings} />
      <MobileActionBar settings={data.settings} />
    </div>
  );
}
