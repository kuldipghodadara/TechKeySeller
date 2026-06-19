import AboutClient from "./AboutClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us - TechKeySeller",
  description:
    "Learn how TechKeySeller is empowering e-commerce sellers in India with automated client-side logistic processing tools.",
  keywords: "about techkeyseller, e-commerce automation india, client side pdf tools, who we are",
};

export default function Page() {
  return <AboutClient />;
}
