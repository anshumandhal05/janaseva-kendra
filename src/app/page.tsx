import type { Metadata } from "next";
import { getPublicSiteData } from "@/lib/data";
import { UI_COPY } from "@/lib/i18n";
import { getAbsoluteUrl, getSiteUrl } from "@/lib/site-url";
import { SetupBanner } from "@/components/public/SetupBanner";
import { SiteHeader } from "@/components/public/SiteHeader";
import { NoticeBanner } from "@/components/public/NoticeBanner";
import { HeroSection } from "@/components/public/HeroSection";
import { PublicHomeClient } from "@/components/public/PublicHomeClient";
import { HowItWorksSection } from "@/components/public/HowItWorksSection";
import { WhyChooseUsSection } from "@/components/public/WhyChooseUsSection";
import { OpeningHoursSection } from "@/components/public/OpeningHoursSection";
import { ContactSection } from "@/components/public/ContactSection";
import { FaqSection } from "@/components/public/FaqSection";
import { SiteFooter } from "@/components/public/SiteFooter";
import { MobileActionBar } from "@/components/public/MobileActionBar";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = getSiteUrl();
  const logoFullUrl = getAbsoluteUrl("/brand/logo-full.jpg");
  const data = await getPublicSiteData();

  const kendraName = data.settings?.kendra_name || "Anshuman Communication";
  const place = data.settings?.place || "Jajpur Road, Odisha";
  const title = `${kendraName} — Janaseva Kendra, ${place}`;
  const description = `${kendraName} Janaseva Kendra in ${place}. Check PAN card, voter ID, income/caste/resident certificate, ration card, Ayushman card, online form fill-up, printing and document services, charges, required documents and opening hours.`;

  return {
    title: {
      absolute: title,
    },
    description,
    keywords: [
      kendraName,
      `Janaseva Kendra ${place}`,
      `CSC ${place}`,
      `PAN card ${place}`,
      "voter ID correction",
      "income certificate",
      "caste certificate",
      "resident certificate",
      "ration card services",
      "Ayushman card",
      "online form fill-up",
    ],
    alternates: {
      canonical: siteUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: siteUrl,
      siteName: kendraName,
      title,
      description,
      images: [
        {
          url: logoFullUrl,
          width: 1200,
          height: 630,
          alt: `${kendraName} Janaseva Kendra logo`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [logoFullUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function HomePage() {
  const data = await getPublicSiteData();

  if (!data.configured) {
    return <SetupBanner mode="missing-env" />;
  }

  if (data.error) {
    return <SetupBanner mode="db-error" errorMessage={data.error} />;
  }

  if (!data.settings) {
    return <SetupBanner mode="missing-data" />;
  }

  const siteUrl = getSiteUrl();
  const logoFullUrl = getAbsoluteUrl("/brand/logo-full.jpg");
  const featuredServices = data.services.filter((s) => s.is_featured);

  const openingHoursSpec = data.weeklyHours
    .filter((h) => !h.is_holiday)
    .flatMap((h) => {
      if (h.break_enabled && h.break_start && h.break_end) {
        return [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.day_name,
            opens: h.open_time,
            closes: h.break_start,
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.day_name,
            opens: h.break_end,
            closes: h.close_time,
          },
        ];
      }
      return [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.day_name,
          opens: h.open_time,
          closes: h.close_time,
        },
      ];
    });

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: data.settings.kendra_name,
    alternateName: `${data.settings.kendra_name} Janaseva Kendra`,
    description: `Independent Janaseva Kendra / citizen service and digital assistance centre in ${data.settings.place}; not an official government portal.`,
    url: siteUrl,
    image: logoFullUrl,
    telephone: data.settings.phone || undefined,
    email: data.settings.email || undefined,
    hasMap: data.settings.google_maps_link || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: data.settings.address || undefined,
      addressLocality: "Jajpur Road",
      addressRegion: "Odisha",
      addressCountry: "IN",
    },
    areaServed: [
      {
        "@type": "City",
        name: "Jajpur Road",
      },
      {
        "@type": "AdministrativeArea",
        name: "Jajpur District, Odisha",
      },
    ],
    openingHoursSpecification: openingHoursSpec,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: UI_COPY.en.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FBF9]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SiteHeader settings={data.settings} weeklyHours={data.weeklyHours} />
      <NoticeBanner settings={data.settings} />

      <main className="flex-1">
        <HeroSection
          settings={data.settings}
          weeklyHours={data.weeklyHours}
          featuredServices={featuredServices}
        />

        <PublicHomeClient
          settings={data.settings}
          services={data.services}
          middleSections={
            <>
              <HowItWorksSection />
              <WhyChooseUsSection />
              <OpeningHoursSection
                settings={data.settings}
                weeklyHours={data.weeklyHours}
              />
            </>
          }
        />

        <ContactSection settings={data.settings} />
        <FaqSection />
      </main>

      <SiteFooter settings={data.settings} />
      <MobileActionBar settings={data.settings} />
    </div>
  );
}
