import type { Metadata } from "next";
import { getPublicSiteData } from "@/lib/data";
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
  const data = await getPublicSiteData();
  if (!data.settings) {
    return {
      title: "Janaseva Kendra — Citizen Digital & Documentation Services",
    };
  }
  return {
    title: `${data.settings.kendra_name} — ${data.settings.place}`,
    description: `${data.settings.tagline}. Visit ${data.settings.kendra_name} in ${data.settings.place} for PAN, Voter ID, certificates, online forms, and print services.`,
    openGraph: {
      title: `${data.settings.kendra_name} — ${data.settings.place}`,
      description: data.settings.tagline,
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

  const featuredServices = data.services.filter((s) => s.is_featured);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: data.settings.kendra_name,
    description: data.settings.tagline,
    telephone: data.settings.phone,
    email: data.settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: data.settings.address,
      addressLocality: data.settings.place,
      addressCountry: "IN",
    },
    openingHoursSpecification: data.weeklyHours
      .filter((h) => !h.is_holiday)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.day_name,
        opens: h.open_time,
        closes: h.close_time,
      })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
