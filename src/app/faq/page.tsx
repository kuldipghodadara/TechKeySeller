import FaqClient from "./FaqClient";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | labelprime",
  description:
    "Find answers to the most commonly asked questions about labelprime's e-commerce logistics tools, AdSense compliance, data privacy, and subscription plans.",
  keywords: "faq, labelprime support, help, questions, refund policy, data safety",
  alternates: {
    canonical: "https://www.labelprime.in/faq",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <FaqClient />
    </>
  );
}
