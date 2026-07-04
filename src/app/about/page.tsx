import AboutClient from "./AboutClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | TechKeySeller E-commerce Automation",
  description:
    "Learn how TechKeySeller is empowering e-commerce sellers in India with automated client-side logistic processing tools. Secure data, sorting, high qty, 24*7 support.",
  keywords: "about techkeyseller, e-commerce automation india, client side pdf tools, who we are, meesho page crop, text invoice free, sorting, high qty, excel report seller wise, 7 day free, login, register, secure data, 24*7 support",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "About Us | TechKeySeller E-commerce Automation",
    description: "Learn how TechKeySeller is empowering e-commerce sellers in India with automated tools.",
    images: [{ url: "/api/og?title=About%20Us%20%7C%20TechKeySeller%20E-commerce%20Automation", width: 1200, height: 630, alt: "TechKeySeller" }],
  },
};

export default function Page() {
  return <AboutClient />;
}
