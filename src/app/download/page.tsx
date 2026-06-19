import Navbar from "@/components/Navbar";
import DownloadClient from "./DownloadClient";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Download | TechKeySeller",
  description: "Download desktop clients for Meesho, Flipkart, Amazon, and Myntra. Process your shipping labels offline with ease.",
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
