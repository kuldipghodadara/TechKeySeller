import RegisterClient from "./RegisterClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Start | labelprime E-commerce Automation",
  description:
    "Register for a free start to automate your Meesho and Flipkart operations. Secure data, courier sorting, excel reports seller wise, and 24*7 support.",
  keywords: "register, free start, secure data, meesho page crop, text invoice free, sorting, high qty, excel report seller wise, free start, login, register, secure data, 24*7 support",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "Free Start | labelprime E-commerce Automation",
    description: "Register for a free start to automate your Meesho and Flipkart operations. 24*7 support and secure data.",
    images: [{ url: "/api/og?title=Free%20Start%20%7C%20labelprime%20E-commerce%20Automation", width: 1200, height: 630, alt: "labelprime" }],
  },
};

export default function RegisterPage() {
  return <RegisterClient />;
}
