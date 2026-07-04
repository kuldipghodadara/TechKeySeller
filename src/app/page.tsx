import HomeClient from "./HomeClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TechKeySeller - Automate Your Marketplace Operations",
  description:
    "Process, Crop, Download & Manage thousands of Meesho, Flipkart, and Amazon shipping labels in seconds. Increase packing speed by 400% with absolute data privacy. Free 7 day trial.",
  keywords: "meesho page crop, text invoice free, sorting, high qty, excel report seller wise, 7 day free, login, register, secure data, 24*7 support, meesho, flipkart, amazon, pdf cropper, label crop, label download, courier sort, sku sort, seller tool, e-commerce automation",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "TechKeySeller - Automate Your Marketplace Operations",
    description: "Process, Crop, Download & Manage thousands of Meesho, Flipkart, and Amazon shipping labels in seconds. Free 7 day trial.",
    images: [{ url: "/api/og?title=TechKeySeller%20-%20Automate%20Your%20Marketplace%20Operations", width: 1200, height: 630, alt: "TechKeySeller" }],
  },
};

export default function Page() {
  return <HomeClient />;
}
