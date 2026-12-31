import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import type { SupportedLocale } from "@/lib/i18n";
import {
  getAbsoluteUrl,
  getGoogleVerificationCode,
  getSiteUrl,
} from "@/lib/site-url";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { ToastProvider } from "@/components/ui/ToastProvider";

const siteUrl = getSiteUrl();
const logoFullUrl = getAbsoluteUrl("/brand/logo-full.jpg");
const googleVerification = getGoogleVerificationCode();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anshuman Communication — Janaseva Kendra, Jajpur Road, Odisha",
    template: "%s | Anshuman Communication",
  },
  description:
    "Anshuman Communication Janaseva Kendra in Jajpur Road, Odisha. Check PAN card, voter ID, income/caste/resident certificate, ration card, Ayushman card, online form fill-up, printing and document services, charges, required documents and opening hours.",
  keywords: [
    "Anshuman Communication",
    "Janaseva Kendra Jajpur Road",
    "CSC Jajpur Road",
    "PAN card Jajpur Road",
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
    siteName: "Anshuman Communication",
    title: "Anshuman Communication — Janaseva Kendra, Jajpur Road, Odisha",
    description:
      "Anshuman Communication Janaseva Kendra in Jajpur Road, Odisha. Check PAN card, voter ID, income/caste/resident certificate, ration card, Ayushman card, online form fill-up, printing and document services, charges, required documents and opening hours.",
    images: [
      {
        url: logoFullUrl,
        width: 1200,
        height: 630,
        alt: "Anshuman Communication Janaseva Kendra logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anshuman Communication — Janaseva Kendra, Jajpur Road, Odisha",
    description:
      "Anshuman Communication Janaseva Kendra in Jajpur Road, Odisha. Check service charges, required documents and opening hours.",
    images: [logoFullUrl],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: googleVerification ? { google: googleVerification } : undefined,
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
