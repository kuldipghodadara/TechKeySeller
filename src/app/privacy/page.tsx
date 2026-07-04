import PrivacyClient from "./PrivacyClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | 100% Secure Data at TechKeySeller",
  description:
    "Your privacy is our priority. Read the TechKeySeller privacy policy to understand how we protect your customer data using 100% client-side execution. Secure data guaranteed.",
  keywords: "privacy policy, data privacy, techkeyseller data safety, data privacy policy, secure data, 100% secure, meesho page crop, text invoice free, excel report seller wise, 24*7 support",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "Privacy Policy | 100% Secure Data at TechKeySeller",
    description: "Your privacy is our priority. Read our policy to understand how we protect your customer data using 100% client-side execution.",
    images: [{ url: "/api/og?title=Privacy%20Policy%20%7C%20100%25%20Secure%20Data%20at%20TechKeySeller", width: 1200, height: 630, alt: "TechKeySeller" }],
  },
};

export default function Page() {
  return <PrivacyClient />;
}
