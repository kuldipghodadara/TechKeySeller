import PlansClient from "./PlansClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing Plans | TechKeySeller",
  description:
    "Select the perfect pricing plan tailored to your order volume. Affordable rates for Flipkart, Meesho, and Amazon sellers. Start with a 7 day free trial.",
  keywords: "pricing plans, techkeyseller subscription, meesho unlimited plan, flipkart order plan, subscription rates, high qty, 7 day free, login, register, excel report seller wise, meesho page crop, text invoice free",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "Pricing Plans | TechKeySeller",
    description: "Select the perfect pricing plan tailored to your order volume. Affordable rates for Flipkart, Meesho, and Amazon sellers.",
    images: [{ url: "/api/og?title=Pricing%20Plans%20%7C%20TechKeySeller", width: 1200, height: 630, alt: "TechKeySeller" }],
  },
};

export default function Page() {
  return <PlansClient />;
}
