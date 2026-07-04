import MeeshoClient from "./MeeshoClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meesho PDF Label Cropper & Sort Tool | TechKeySeller",
  description:
    "Extract SKUs, sort by courier companies, and crop Meesho shipping labels instantly into print-ready A6 sizes with zero watermark. Free 7 day trial.",
  keywords: "meesho page crop, text invoice free, sorting, high qty, excel report seller wise, 7 day free, login, register, secure data, 24*7 support, meesho, meesho label cropper, bulk meesho crop, courier sorting, meesho seller tool, meesho pdf crop",
  category: "E-commerce Automation Tool",
  openGraph: {
    title: "Meesho PDF Label Cropper & Sort Tool | TechKeySeller",
    description: "Extract SKUs, sort by courier companies, and crop Meesho shipping labels instantly into print-ready A6 sizes with zero watermark.",
    images: [{ url: "/api/og?title=Meesho%20PDF%20Label%20Cropper%20%26%20Sort%20Tool%20%7C%20TechKeySeller", width: 1200, height: 630, alt: "TechKeySeller" }],
  },
};

export default function Page() {
  return <MeeshoClient />;
}
