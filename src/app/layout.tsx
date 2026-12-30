import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import type { SupportedLocale } from "@/lib/i18n";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { ToastProvider } from "@/components/ui/ToastProvider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anshuman Communication — Janaseva Kendra",
    template: "%s | Anshuman Communication",
  },
  description:
    "Anshuman Communication — Janaseva Kendra offering PAN card, Voter ID, Income/Caste/Resident certificates, Ration card, Ayushman card, online form fill-up, bill payments, and print services.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Anshuman Communication — Janaseva Kendra",
    title: "Anshuman Communication — Janaseva Kendra",
    description:
      "Check service charges, processing times, required documents, and live open/closed timings before visiting.",
    images: [
      {
        url: "/brand/logo-full.jpg",
        width: 1200,
        height: 630,
        alt: "Anshuman Communication Janaseva Kendra logo",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const cookieLang = cookieStore.get("jk_lang")?.value;
  const initialLocale: SupportedLocale =
    cookieLang === "or" || cookieLang === "hi" ? cookieLang : "en";

  return (
    <html lang={initialLocale} className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Sans+Oriya:wght@400;500;600;700&family=Noto+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F7FBF9] text-[#102A33]">
        <LanguageProvider initialLocale={initialLocale}>
          <ToastProvider>{children}</ToastProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
