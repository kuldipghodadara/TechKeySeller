import ContactClient from "./ContactClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Support - TechKeySeller",
  description:
    "Need help? Reach out to TechKeySeller support for any queries regarding Flipkart, Meesho, or Amazon label cropping tools.",
  keywords: "contact techkeyseller, customer support, contact support, help desk, contact email",
};

export default function Page() {
  return <ContactClient />;
}
