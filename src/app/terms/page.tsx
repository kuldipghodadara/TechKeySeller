import TermsClient from "./TermsClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service - TechKeySeller",
  description:
    "Read the terms of service and conditions for using TechKeySeller's marketplace automation tools.",
  keywords: "terms of service, terms and conditions, terms of use",
};

export default function Page() {
  return <TermsClient />;
}
