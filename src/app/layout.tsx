import type { Metadata } from "next";
import "./globals.css";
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F7FBF9] text-[#102A33]">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
