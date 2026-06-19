import RefundsClient from "./RefundsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy - TechKeySeller",
  description:
    "Read our refund policy. TechKeySeller offers a 7-day free trial on all seller tools, with clear refund guidelines.",
  keywords: "refund policy, cancellation policy, trial refund, refund guidelines",
};

export default function Page() {
  return <RefundsClient />;
}
