import RefundsClient from "./RefundsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy | labelprime",
  description:
    "Read our refund policy. labelprime offers a free start on all seller tools, with clear refund guidelines. Register for a free start today.",
  keywords: "refund policy, cancellation policy, free start refund, refund guidelines, free start, login, register, meesho page crop, text invoice free, excel report seller wise, 24*7 support",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "Refund Policy | labelprime",
    description: "labelprime offers a free start on all seller tools, with clear refund guidelines.",
    images: [{ url: "/api/og?title=Refund%20Policy%20%7C%20labelprime", width: 1200, height: 630, alt: "labelprime" }],
  },
  alternates: {
    canonical: "https://www.labelprime.in/refunds",
  },
};

export default function Page() {
  return <RefundsClient />;
}
