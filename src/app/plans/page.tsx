import PlansClient from "./PlansClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing Plans | labelprime",
  description:
    "Select the perfect pricing plan tailored to your order volume. Affordable rates for Flipkart, Meesho, and Amazon sellers. Start with a free start.",
  keywords: "pricing plans, labelprime subscription, meesho unlimited plan, flipkart order plan, subscription rates, high qty, free start, login, register, excel report seller wise, meesho page crop, text invoice free",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "Pricing Plans | labelprime",
    description: "Select the perfect pricing plan tailored to your order volume. Affordable rates for Flipkart, Meesho, and Amazon sellers.",
    images: [{ url: "/api/og?title=Pricing%20Plans%20%7C%20labelprime", width: 1200, height: 630, alt: "labelprime" }],
  },
  alternates: {
    canonical: "https://www.labelprime.in/plans",
  },
};

export default function Page() {
  return <PlansClient />;
}
