import TermsClient from "./TermsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | TechKeySeller",
  description:
    "Read the terms of service and conditions for using TechKeySeller's marketplace automation tools. Secure data, 24*7 support, transparent terms.",
  keywords: "terms of service, terms and conditions, terms of use, techkeyseller terms, secure data, 24*7 support, meesho page crop, text invoice free, sorting, excel report seller wise",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "Terms of Service | TechKeySeller",
    description: "Read the terms of service and conditions for using TechKeySeller's marketplace automation tools.",
    images: [{ url: "/api/og?title=Terms%20of%20Service%20%7C%20TechKeySeller", width: 1200, height: 630, alt: "TechKeySeller" }],
  },
};

export default function Page() {
  return <TermsClient />;
}
