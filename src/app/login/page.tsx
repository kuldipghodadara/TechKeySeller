import LoginClient from "./LoginClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Secure Login | TechKeySeller E-commerce Automation",
  description:
    "Login to TechKeySeller to automate your Meesho and Flipkart operations. Secure data, courier sorting, excel reports seller wise, and 24*7 support.",
  keywords: "login, secure data, meesho page crop, text invoice free, sorting, high qty, excel report seller wise, 7 day free, login, register, secure data, 24*7 support",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "Secure Login | TechKeySeller E-commerce Automation",
    description: "Login to TechKeySeller to automate your Meesho and Flipkart operations.",
    images: [{ url: "/api/og?title=Secure%20Login%20%7C%20TechKeySeller%20E-commerce%20Automation", width: 1200, height: 630, alt: "TechKeySeller" }],
  },
};

export default function LoginPage() {
  return <LoginClient />;
}
