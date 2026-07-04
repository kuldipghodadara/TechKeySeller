import RegisterClient from "./RegisterClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start Free Trial | TechKeySeller E-commerce Automation",
  description:
    "Register for a 7 day free trial to automate your Meesho and Flipkart operations. Secure data, courier sorting, excel reports seller wise, and 24*7 support.",
  keywords: "register, 7 day free, secure data, meesho page crop, text invoice free, sorting, high qty, excel report seller wise, 7 day free, login, register, secure data, 24*7 support",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "Start Free Trial | TechKeySeller E-commerce Automation",
    description: "Register for a 7 day free trial to automate your Meesho and Flipkart operations. 24*7 support and secure data.",
    images: [{ url: "/api/og?title=Start%20Free%20Trial%20%7C%20TechKeySeller%20E-commerce%20Automation", width: 1200, height: 630, alt: "TechKeySeller" }],
  },
};

export default function RegisterPage() {
  return <RegisterClient />;
}
