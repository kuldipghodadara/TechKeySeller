import AmazonClient from "./AmazonClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Amazon PDF Label Splitter & Extractor | labelprime",
  description:
    "Automatically split Amazon shipping labels from tax invoices. Discard even pages and compile clean print-ready labels in one document. Free start.",
  keywords: "amazon, amazon label splitter, remove invoice pdf, amazon pdf crop, amazon seller tool, crop amazon labels, text invoice free, sorting, high qty, excel report seller wise, free start, secure data, 24*7 support",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "Amazon PDF Label Splitter & Extractor | labelprime",
    description: "Automatically split Amazon shipping labels from tax invoices. Discard even pages and compile clean print-ready labels.",
    images: [{ url: "/api/og?title=Amazon%20PDF%20Label%20Splitter%20%26%20Extractor%20%7C%20labelprime", width: 1200, height: 630, alt: "labelprime" }],
  },
  alternates: {
    canonical: "https://www.labelprime.in/amazon",
  },
};

export default function Page() {
  return <AmazonClient />;
}
