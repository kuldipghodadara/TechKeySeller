import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import WhatsAppButton from "@/components/WhatsAppButton";
import AdScriptManager from "@/components/ads/AdScriptManager";
import JsonLd from "@/components/JsonLd";
import {
  websiteSchema,
  organizationSchema,
  softwareSchema,
  faqSchema,
} from "@/lib/schema";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.labelprime.in"),
  title: {
    template: "%s | labelprime",
    default:
      "Meesho & Flipkart Label Crop Tool – Free Trial | labelprime",
  },
  description:
    "Free Meesho label crop tool — sort by courier, SKU, bulk upload & export CSV. Also supports Flipkart, Amazon & Myntra. 7-day free trial. 100% data privacy.",
  applicationName: "labelprime",
  authors: [{ name: "labelprime", url: "https://www.labelprime.in" }],
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  category: "E-commerce Software",
  openGraph: {
    title:
      "Meesho & Flipkart Label Crop Tool – Free Trial | labelprime",
    description:
      "Crop, sort by courier, filter by SKU & export CSV for Meesho, Flipkart, Amazon, Myntra. 7-day free trial. 100% client-side data privacy.",
    url: "https://www.labelprime.in",
    siteName: "labelprime",
    images: [
      {
        url: "https://www.labelprime.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "labelprime — Meesho & Flipkart Label Crop Tool",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meesho & Flipkart Label Crop Tool | labelprime",
    description:
      "Free Meesho label crop tool with courier sort, SKU filter, multi-file upload, and CSV export. 7-day free trial.",
    images: ["https://www.labelprime.in/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.labelprime.in",
  },
  // TODO: Replace with your actual Google Search Console verification code
  // verification: { google: "YOUR_GOOGLE_VERIFICATION_CODE" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Global Structured Data — injected on every page */}
        <JsonLd data={websiteSchema} />
        <JsonLd data={organizationSchema} />
        <JsonLd data={softwareSchema} />
        <JsonLd data={faqSchema} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Providers>
          <Navbar />
          <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <AdScriptManager />
        </Providers>
      </body>
    </html>
  );
}
