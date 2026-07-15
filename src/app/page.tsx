import HomeClient from "./HomeClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "labelprime – Meesho & Flipkart Label Crop Tool | Free Trial",
  description:
    "labelprime (label prime) — Free Meesho label crop tool. Sort by courier, SKU, bulk upload & export CSV. Supports Flipkart, Amazon & Myntra. 7-day free trial. 100% data privacy.",
  keywords: [
    // Brand keywords — primary search targets
    "labelprime",
    "label prime",
    "labelprime.in",
    "label prime india",
    "labelprime tool",
    "label prime app",
    "label prime software",
    "labelprime meesho",
    "label prime meesho tool",
    // Product keywords
    "meesho label crop tool",
    "meesho pdf cropper",
    "flipkart label crop tool",
    "amazon shipping label",
    "meesho courier sort",
    "meesho sku sort",
    "bulk label crop",
    "meesho label download",
    "shipping label automation india",
    "meesho seller tool",
    "meesho multi file upload",
    "meesho excel report",
    "meesho high quantity bracket",
    "meesho 24 sorting",
    "label crop software",
    "meesho blank page remove",
    "flipkart label automation",
    "amazon label cropper",
    "myntra label tool",
    "ecommerce label software india",
  ],
  alternates: {
    canonical: "https://www.labelprime.in/",
  },
  openGraph: {
    title:
      "labelprime – Meesho & Flipkart Label Crop Tool | Free Trial",
    description:
      "labelprime: Crop, sort by courier, filter by SKU & export CSV for Meesho, Flipkart, Amazon, Myntra. 7-day free trial. 100% client-side data privacy.",
    url: "https://www.labelprime.in/",
    siteName: "labelprime",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.labelprime.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "labelprime — Meesho & Flipkart Label Crop Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "labelprime – Meesho & Flipkart Label Crop Tool",
    description:
      "labelprime: Free Meesho label crop tool with courier sort, SKU filter, multi-file upload, and CSV export. 7-day free trial.",
    images: ["https://www.labelprime.in/og-image.png"],
  },
};

export default function Page() {
  return <HomeClient />;
}
