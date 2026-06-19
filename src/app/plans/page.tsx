import PlansClient from "./PlansClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flexible Subscription Plans - TechKeySeller",
  description:
    "Select the perfect pricing plan tailored to your order volume. Affordable rates for Flipkart, Meesho, and Amazon sellers starting from Rs. 200.",
  keywords: "pricing plans, techkeyseller subscription, meesho unlimited plan, flipkart order plan, subscription rates",
};

export default function Page() {
  return <PlansClient />;
}
