import RefundsClient from "./RefundsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy | labelprime",
  description:
    "Read our refund policy. labelprime offers a 7-day free trial on all seller tools, with clear refund guidelines. Register for a 7 day free trial today.",
  keywords: "refund policy, cancellation policy, trial refund, refund guidelines, 7 day free, login, register, meesho page crop, text invoice free, excel report seller wise, 24*7 support",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "Refund Policy | labelprime",
    description: "labelprime offers a 7-day free trial on all seller tools, with clear refund guidelines.",
    images: [{ url: "/api/og?title=Refund%20Policy%20%7C%20labelprime", width: 1200, height: 630, alt: "labelprime" }],
  },
};

export default function Page() {
  return <RefundsClient />;
}
