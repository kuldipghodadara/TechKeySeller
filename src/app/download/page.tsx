import Navbar from "@/components/Navbar";
import DownloadClient from "./DownloadClient";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Download | labelprime",
  description: "Download desktop clients for Meesho, Flipkart, Amazon, and Myntra. Process your shipping labels offline with ease.",
  keywords: "download labelprime, desktop client, offline label crop, offline app",
  openGraph: {
    title: "Download | labelprime",
    description: "Download desktop clients for Meesho, Flipkart, Amazon, and Myntra. Process your shipping labels offline with ease.",
    images: [{ url: "/api/og?title=Download%20%7C%20labelprime", width: 1200, height: 630, alt: "labelprime" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Download | labelprime",
    description: "Download desktop clients for Meesho, Flipkart, Amazon, and Myntra. Process your shipping labels offline with ease.",
    images: ["/api/og?title=Download%20%7C%20labelprime"],
  },
  alternates: {
    canonical: "https://www.labelprime.in/download",
  },
};

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <main className="flex-grow flex items-center justify-center">
        <DownloadClient />
      </main>
    </div>
  );
}
