import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicServiceBySlug } from "@/lib/data";
import { getAbsoluteUrl, getSiteUrl } from "@/lib/site-url";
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
    return {
      title: "Service Not Found",
      robots: { index: false, follow: false },
    };
  }

  const serviceUrl = getAbsoluteUrl(`/services/${data.service.slug}`);
  const ogImage = data.service.image_url || getAbsoluteUrl("/brand/logo-full.jpg");
  const title = `${data.service.name} in Jajpur Road — ${data.settings.kendra_name} Janaseva Kendra`;
  const description = `Apply for ${data.service.name} at ${data.settings.kendra_name} Janaseva Kendra, ${data.settings.place}. ${data.service.short_description} Check service charge, processing time and required documents before visiting.`;

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: serviceUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: serviceUrl,
      siteName: data.settings.kendra_name,
      title,
      description,
      images: [
        {
          url: ogImage,
          alt:
            data.service.image_alt ||
            `${data.service.name} service at ${data.settings.kendra_name} Janaseva Kendra, ${data.settings.place}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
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

  const siteUrl = getSiteUrl();
  const serviceUrl = getAbsoluteUrl(`/services/${data.service.slug}`);
  const isSamplePrice = data.service.price_note
    ?.toLowerCase()
    .includes("sample");

  const serviceJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.service.name,
    description: data.service.full_description || data.service.short_description,
    serviceType: data.service.category,
    url: serviceUrl,
    provider: {
      "@type": "LocalBusiness",
      name: data.settings.kendra_name,
      url: siteUrl,
      telephone: data.settings.phone || undefined,
      address: {
        "@type": "PostalAddress",
        streetAddress: data.settings.address || undefined,
        addressLocality: "Jajpur Road",
        addressRegion: "Odisha",
        addressCountry: "IN",
      },
    },
    areaServed: [
      { "@type": "City", name: "Jajpur Road" },
      { "@type": "AdministrativeArea", name: "Jajpur District, Odisha" },
    ],
  };

  if (!isSamplePrice && data.service.price >= 0) {
    serviceJsonLd.offers = {
      "@type": "Offer",
      price: String(data.service.price),
      priceCurrency: "INR",
      url: serviceUrl,
    };
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${siteUrl}/#services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: data.service.name,
        item: serviceUrl,
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FBF9]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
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
