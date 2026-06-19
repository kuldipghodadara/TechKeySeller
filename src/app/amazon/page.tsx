import AmazonClient from "./AmazonClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Amazon PDF Label Splitter & Extractor | TechKeySeller",
  description:
    "Automatically split Amazon shipping labels from tax invoices. Discard even pages and compile clean print-ready labels in one document.",
  keywords: "amazon, amazon label splitter, remove invoice pdf, amazon pdf crop, amazon seller tool, crop amazon labels",
};

export default function Page() {
  return <AmazonClient />;
}
