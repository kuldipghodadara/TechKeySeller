import PrivacyClient from "./PrivacyClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - TechKeySeller",
  description:
    "Your privacy is our priority. Read the TechKeySeller privacy policy to understand how we protect your customer data using 100% client-side execution.",
  keywords: "privacy policy, data privacy, techkeyseller data safety, data privacy policy",
};

export default function Page() {
  return <PrivacyClient />;
}
