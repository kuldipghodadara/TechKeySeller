import MeeshoClient from "./MeeshoClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Meesho Label Crop Tool — Courier Sort, SKU Filter & Bulk Download | labelprime",
  description:
    "Crop Meesho shipping label PDFs by courier company, SKU, multi-file upload & CSV export. Remove blank pages, add bookmarks. 7-day free trial. 100% client-side privacy.",
  keywords: [
    "meesho label crop tool",
    "meesho pdf cropper",
    "meesho courier sort",
    "meesho sku sort",
    "meesho multi file upload",
    "meesho excel report",
    "meesho shipping label download",
    "meesho label automation",
    "meesho seller tool",
    "meesho 4x4 label",
    "meesho blank page remove",
    "meesho high quantity bracket",
    "meesho 24 sorting",
    "meesho pdf crop",
    "meesho bulk label crop",
    "shipping label crop meesho",
    "meesho label size crop",
    "meesho thermal printer label",
  ],
  alternates: {
    canonical: "https://www.labelprime.in/meesho",
  },
  openGraph: {
    title:
      "Meesho Label Crop Tool — Courier Sort, SKU Filter & Bulk Download | labelprime",
    description:
      "Crop Meesho shipping labels by courier, SKU & multi-file batch. CSV export. 100% data privacy. 7-day free trial.",
    url: "https://www.labelprime.in/meesho",
    images: [
      {
        url: "https://www.labelprime.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "labelprime Meesho Label Crop Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Meesho Label Crop Tool | labelprime",
    description:
      "Crop Meesho labels by courier sort, SKU, bulk upload & CSV export. Free 7-day trial.",
    images: ["https://www.labelprime.in/og-image.png"],
  },
};

export default function Page() {
  return <MeeshoClient />;
}
