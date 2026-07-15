import FlipkartClient from "./FlipkartClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Flipkart Label Crop Tool — Bulk Orders | labelprime",
  description:
    "Automate Flipkart shipping label cropping. 100% data privacy.",
  keywords: [
    "flipkart label crop tool",
    "flipkart pdf cropper",
    "flipkart label automation",
    "flipkart courier sort",
    "flipkart sku sort",
    "flipkart IMEI order processing",
    "flipkart bulk label crop",
    "flipkart seller tool",
    "flipkart label download",
    "flipkart shipping label",
    "flipkart bulk inward quality",
    "flipkart invoice splitter",
  ],
  alternates: {
    canonical: "https://www.labelprime.in/flipkart",
  },
  openGraph: {
    title:
      "Flipkart Label Crop Tool — Bulk Orders, | labelprime",
    description:
      "Crop Flipkart labels",
    url: "https://www.labelprime.in/flipkart",
    images: [
      {
        url: "https://www.labelprime.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "labelprime Flipkart Label Crop Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flipkart Label Crop Tool | labelprime",
    description:
      "Crop Flipkart labels",
    images: ["https://www.labelprime.in/og-image.png"],
  },
};

export default function Page() {
  return <FlipkartClient />;
}
