"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Check, Download, Sparkles } from "lucide-react";

const pricingData = [
  {
    name: "Flipkart",
    logoText: "F",
    logoStyle: "bg-blue-50 text-blue-600 border-blue-100 text-2xl font-extrabold",
    color: "border-t-4 border-t-blue-500",
    tiers: [
      "200 Rs - 1000 order (20 Paise/Order)",
      "1900 Rs - 10000 order (19 Paise/Order)",
      "8500 Rs - 50000 order (17 Paise/Order)",
      "15000 Rs - 100000 order (15 Paise/Order)"
    ]
  },
  {
    name: "Amazon Flex",
    logoText: "amazon",
    logoStyle: "bg-amber-50 text-amber-700 border-amber-100 text-sm font-extrabold",
    color: "border-t-4 border-t-amber-500",
    tiers: [
      "200 Rs - 1000 order (20 Paise/Order)",
      "1500 Rs - 10005 order (15 Paise/Order)",
      "3000 Rs - 25000 order (12 Paise/Order)",
      "5000 Rs - 50000 order (10 Paise/Order)"
    ]
  },
  {
    name: "Myntra",
    logoText: "M",
    logoStyle: "bg-rose-50 text-rose-600 border-rose-100 text-2xl font-black",
    color: "border-t-4 border-t-pink-500",
    tiers: [
      "200 Rs - 1000 order (20 Paise/Order)",
      "1800 Rs - 10000 order (18 Paise/Order)",
      "3750 Rs - 25000 order (15 Paise/Order)",
      "6000 Rs - 50000 order (12 Paise/Order)"
    ]
  },
  {
    name: "Meesho",
    logoText: "meesho",
    logoStyle: "bg-pink-50 text-pink-600 border-pink-100 text-xs font-black",
    color: "border-t-4 border-t-pink-600",
    tiers: [
      "500 Rs - Unlimited (1 Month)",
      "1450 Rs - Unlimited (3 Month)",
      "2800 Rs - Unlimited (6 Month)",
      "5500 Rs - Unlimited (12 Month)"
    ]
  }
];

export default function PlansPage() {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleTryForFree = (cardName: string) => {
    setDownloadingId(cardName);
    toast.info(`ℹ Initializing free trial setup for ${cardName}...`);

    setTimeout(() => {
      setDownloadingId(null);
      toast.success(`✅ Free trial package download started for ${cardName}!`);
      
      // Trigger mock file download
      const el = document.createElement("a");
      const file = new Blob([
        `TechKeySeller Offline Client\n============================\nMarketplace: ${cardName.toUpperCase()}\nTrial Duration: 7 Days\nStatus: Unlocked\n\nDouble click the executable client on your local machine to process label PDF batches offline.`
      ], { type: 'text/plain' });
      el.href = URL.createObjectURL(file);
      el.download = `TechKeySeller_${cardName.replace(/\s+/g, "_")}_Trial_Setup.txt`;
      document.body.appendChild(el);
      el.click();
      document.body.removeChild(el);
    }, 1500);
  };

  return (
    <div className="space-y-16 max-w-6xl mx-auto">
      
      {/* HEADER SECTION */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary uppercase tracking-wider"
        >
          <Sparkles size={12} />
          Pricing Models
        </motion.div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Flexible Subscription Plans
        </h1>
        <p className="text-base sm:text-lg text-slate-600 font-medium">
          Automate packing flows easily. Choose a flexible model tailored to your order volume and dispatch frequencies.
        </p>
      </section>

      {/* 4-COLUMN PRICING GRID (Matching second screenshot) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {pricingData.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            whileHover={{ y: -8 }}
            className={`bg-white p-6 rounded-[2rem] border border-slate-200/80 shadow-md flex flex-col justify-between ${card.color}`}
          >
            <div className="space-y-6">
              
              {/* Logo & Platform Title */}
              <div className="flex flex-col items-center space-y-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border select-none ${card.logoStyle}`}>
                  {card.logoText}
                </div>
                <h3 className="text-lg font-extrabold text-slate-800 tracking-tight">{card.name}</h3>
              </div>

              {/* Tiers List */}
              <ul className="space-y-3 pl-1">
                {card.tiers.map((tier, tIdx) => (
                  <li key={tIdx} className="flex gap-2 items-start text-xs font-semibold text-slate-600">
                    <Check size={14} className="text-primary shrink-0 mt-0.5" />
                    <span>{tier}</span>
                  </li>
                ))}
              </ul>

            </div>

            {/* Trial Button */}
            <div className="mt-8 pt-4">
              <button
                onClick={() => handleTryForFree(card.name)}
                disabled={downloadingId !== null}
                className="w-full py-3.5 border border-primary text-primary hover:bg-primary hover:text-white rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
              >
                {downloadingId === card.name ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-primary border-t-transparent animate-spin rounded-full" />
                    Downloading...
                  </>
                ) : (
                  "Try For Free"
                )}
              </button>
            </div>

          </motion.div>
        ))}
      </section>

    </div>
  );
}
