import MeeshoClient from "./MeeshoClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meesho PDF Label Cropper & Sort Tool | TechKeySeller",
  description:
    "Extract SKUs, sort by courier companies, and crop Meesho shipping labels instantly into print-ready A6 sizes with zero watermark.",
  keywords: "meesho, meesho label cropper, bulk meesho crop, courier sorting, meesho seller tool, meesho pdf crop",
};

export default function Page() {
  return <MeeshoClient />;
}
