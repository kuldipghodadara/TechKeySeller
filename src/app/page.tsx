import HomeClient from "./HomeClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TechKeySeller - Automate Your Marketplace Operations",
  description:
    "Process, Crop, Download & Manage thousands of Meesho, Flipkart, and Amazon shipping labels in seconds. Increase packing speed by 400% with absolute data privacy.",
  keywords: "meesho, flipkart, amazon, pdf cropper, label crop, label download, courier sort, sku sort, seller tool, e-commerce automation",
};

export default function Page() {
  return <HomeClient />;
}
