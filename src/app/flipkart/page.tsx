import FlipkartClient from "./FlipkartClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flipkart PDF Label Cropper & Sort Tool | TechKeySeller",
  description:
    "Crop Flipkart shipping labels and split invoices dynamically. Extract barcodes, SKU counts, and courier groups into print-ready sheets. Free 7 day trial.",
  keywords: "flipkart, flipkart label cropper, flipkart pdf crop, invoice splitter, flipkart seller tool, crop flipkart labels, text invoice free, sorting, high qty, excel report seller wise, 7 day free, secure data",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "Flipkart PDF Label Cropper & Sort Tool | TechKeySeller",
    description: "Crop Flipkart shipping labels and split invoices dynamically. Extract barcodes, SKU counts, and courier groups into print-ready sheets.",
    images: [{ url: "/api/og?title=Flipkart%20PDF%20Label%20Cropper%20%26%20Sort%20Tool%20%7C%20TechKeySeller", width: 1200, height: 630, alt: "TechKeySeller" }],
  },
};

export default function Page() {
  return <FlipkartClient />;
}
