import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import WhatsAppButton from "@/components/WhatsAppButton";
import AdScriptManager from "@/components/ads/AdScriptManager";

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
  title: {
    template: "%s | labelprime - Automate Your Marketplace Operations",
    default: "labelprime - Automate Your Marketplace Operations",
  },
  description:
    "Process, Crop, Download & Manage thousands of Meesho and Flipkart marketplace orders in seconds. The ultimate automated tool for Indian e-commerce sellers with secure data, excel report seller wise, sorting, and 24*7 support.",
  keywords: "meesho page crop, text invoice free, sorting, high qty, excel report seller wise, 7 day free, login, register, secure data, 24*7 support, meesho, flipkart, pdf cropper, label crop, label download, courier sort, sku sort, seller tool, e-commerce automation",
  authors: [{ name: "labelprime" }],
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "labelprime - Automate Your Marketplace Operations",
    description: "Process, Crop, Download & Manage thousands of Meesho and Flipkart marketplace orders in seconds. 7 day free trial, 24*7 support, secure data.",
    url: "https://labelprime.in",
    siteName: "labelprime",
    images: [
      {
        url: "/api/og?title=labelprime%20-%20Automate%20Your%20Marketplace%20Operations",
        width: 1200,
        height: 630,
        alt: "labelprime E-commerce Automation",
      }
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "labelprime - Automate Your Marketplace Operations",
    description: "Automate your Meesho and Flipkart operations. Crop pages, sort by courier, excel report seller wise, and secure data.",
    images: ["/api/og?title=labelprime%20-%20Automate%20Your%20Marketplace%20Operations"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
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
