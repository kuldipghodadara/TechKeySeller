import FlipkartClient from "./FlipkartClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flipkart PDF Label Cropper & Sort Tool | TechKeySeller",
  description:
    "Crop Flipkart shipping labels and split invoices dynamically. Extract barcodes, SKU counts, and courier groups into print-ready sheets.",
  keywords: "flipkart, flipkart label cropper, flipkart pdf crop, invoice splitter, flipkart seller tool, crop flipkart labels",
};

export default function Page() {
  return <FlipkartClient />;
}
