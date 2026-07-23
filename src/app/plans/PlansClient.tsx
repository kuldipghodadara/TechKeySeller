"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Check, Download, Sparkles } from "lucide-react";

import { platforms } from "@/config/platforms";
import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";

export default function PlansPage() {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleTryForFree = (cardName: string) => {
    const card = platforms.find(c => c.name === cardName);
    const url = card?.downloadUrl || "YOUR_SERVER_URL_HERE";

    setDownloadingId(cardName);
    toast.info(`ℹ Initializing free start setup for ${cardName}...`);

    setTimeout(() => {
      setDownloadingId(null);
      toast.success(`✅ Free start package download started for ${cardName}!`);

      // Trigger file download using server URL
      const el = document.createElement("a");
      el.href = url; // Platform specific URL
      el.target = "_blank";
      document.body.appendChild(el);
      el.click();
      document.body.removeChild(el);
    }, 1500);
  };

  return (
    <PageWithAdsLayout>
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
        {platforms.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            whileHover={{ y: -8 }}
            className={`bg-white p-6 rounded-[2rem] border border-slate-200/80 shadow-md flex flex-col justify-between ${card.colors?.border || ""}`}
          >
            <div className="space-y-6">

              {/* Logo & Platform Title */}
              <div className="flex flex-col items-center space-y-4">
                <div className="relative w-full h-24 flex items-center justify-center select-none">
                  <div className="relative w-32 h-20">
                    <Image
                      src={card.logoSrc}
                      alt={card.name}
                      fill
                      sizes="128px"
                      className="object-contain"
                      priority
                    />
                  </div>
                </div>
                <h3 className="text-lg font-extrabold text-slate-800 tracking-tight">{card.name}</h3>
              </div>

              {/* Tiers List */}
              <ul className="space-y-3 pl-1">
                {card.pricingTiers.map((tier, tIdx) => (
                  <li key={tIdx} className="flex gap-2 items-start text-xs font-semibold text-slate-600">
                    <Check size={14} className="text-primary shrink-0 mt-0.5" />
                    <span>{tier}</span>
                  </li>
                ))}
              </ul>

            </div>

            {/* Free Start Button */}
            <div className="mt-8 pt-4">
              <button
                onClick={() => handleTryForFree(card.name)}
                disabled={downloadingId !== null || card.name !== "Meesho"}
                className={`w-full py-3.5 border border-primary rounded-xl text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
                  card.name !== "Meesho" 
                    ? "opacity-50 cursor-not-allowed text-primary bg-transparent" 
                    : "text-primary hover:bg-primary hover:text-white cursor-pointer"
                }`}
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
    </PageWithAdsLayout>
  );
}
