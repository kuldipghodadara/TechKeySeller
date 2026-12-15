import ContactClient from "./ContactClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Support | 24*7 labelprime Help Desk",
  description:
    "Need help? Reach out to labelprime support for any queries regarding Flipkart, Meesho, or Amazon label cropping tools. We offer 24*7 support.",
  keywords: "24*7 support, contact labelprime, customer support, contact support, help desk, contact email, meesho page crop, text invoice free, sorting, high qty, excel report seller wise",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "Contact Support | 24*7 labelprime Help Desk",
    description: "Reach out to labelprime support for any queries regarding Flipkart, Meesho, or Amazon label cropping tools.",
    images: [{ url: "/api/og?title=Contact%20Support%20%7C%2024*7%20labelprime%20Help%20Desk", width: 1200, height: 630, alt: "labelprime" }],
  },
  alternates: {
    canonical: "https://www.labelprime.in/contact",
  },
};

export default function Page() {
  return <ContactClient />;
}
