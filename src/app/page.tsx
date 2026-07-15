import HomeClient from "./HomeClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Meesho & Flipkart Label Crop Tool – Free Trial | labelprime",
  description:
    "Free Meesho label crop tool — sort by courier, SKU, bulk upload & export CSV. Also supports Flipkart, Amazon & Myntra. 7-day free trial. 100% data privacy.",
  keywords: [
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
      "Meesho & Flipkart Label Crop Tool – Free Trial | labelprime",
    description:
      "Crop, sort by courier, filter by SKU & export CSV for Meesho, Flipkart, Amazon, Myntra. 7-day free trial. 100% client-side data privacy.",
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
    title: "Meesho & Flipkart Label Crop Tool — labelprime",
    description:
      "Free Meesho label crop tool with courier sort, SKU filter, multi-file upload, and CSV export. 7-day free trial.",
    images: ["https://www.labelprime.in/og-image.png"],
  },
};

export default function Page() {
  return <HomeClient />;
}
