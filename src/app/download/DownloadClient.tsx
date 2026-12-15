"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Download, Monitor, ChevronRight } from "lucide-react";
import { platforms } from "@/config/platforms";
import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";

export default function DownloadClient() {

  const handleDownload = (name: string, url: string) => {
    import("sonner").then(({ toast }) => {
      toast.success(`✅ Client download started for ${name}!`);
      toast.info("ℹ Starting client package installer download...");
      window.open(url, "_blank");
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <PageWithAdsLayout>
      <div className="w-full max-w-7xl mx-auto px-6 py-12 sm:py-20 relative overflow-hidden">

      {/* Decorative Background Blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-pink-500/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      {/* Hero Section */}
      <div className="text-center space-y-6 mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 border border-indigo-200 text-xs font-bold text-indigo-600 uppercase tracking-wider shadow-sm"
        >
          <Monitor size={16} />
          Desktop Applications
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight"
        >
          Download <span style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundImage: 'linear-gradient(to right, #4f46e5, #9333ea)' }}>Client Apps</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-slate-600 font-medium max-w-2xl mx-auto"
        >
          Supercharge your e-commerce workflow. Download our dedicated desktop clients for blazing-fast, offline shipping label processing.
        </motion.p>
      </div>

      {/* Grid section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10"
      >
        {platforms.map((item, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            whileHover={{ y: -8 }}
            className={`bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-white shadow-xl ${item.colors.shadow} hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group overflow-hidden relative`}
          >
            {/* Background Glow inside card */}
            <div className={`absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br ${item.colors.gradient} rounded-full opacity-5 blur-3xl group-hover:opacity-15 transition-opacity duration-500`} />

            <div className="space-y-4 relative z-10">

              {/* Header: Logo and Hover Icon */}
              <div className="flex items-center justify-between">
                <div className="relative w-24 h-16 bg-white rounded-2xl border border-slate-100 flex items-center justify-center p-2 shadow-sm group-hover:scale-105 transition-transform duration-300">
                  <Image
                    src={item.logoSrc}
                    alt={item.desktopName}
                    fill
                    sizes="96px"
                    className="object-contain p-2"
                  />
                </div>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-r ${item.colors.gradient} shadow-lg text-white opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300`}>
                  <Download size={16} />
                </div>
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-slate-900 tracking-tight mb-2">
                  {item.desktopName}
                </h2>
                <p className="text-slate-500 font-medium text-xs leading-relaxed min-h-[48px]">
                  {item.downloadDescription}
                </p>
              </div>
            </div>

            {/* Action Button */}
            <div className="mt-6 relative z-10">
              <button
                onClick={() => handleDownload(item.name, item.downloadUrl)}
                disabled={!item.isDownloadActive}
                className={`w-full relative overflow-hidden text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group/btn ${
                  !item.isDownloadActive
                    ? "bg-slate-300 cursor-not-allowed opacity-70 hover:shadow-none shadow-none"
                    : "bg-blue-600 hover:shadow-xl hover:scale-[1.02] cursor-pointer"
                }`}
                style={{ background: item.isDownloadActive ? 'linear-gradient(to right, #2563eb, #8b5cf6)' : '' }}
              >
                {item.isDownloadActive && (
                  <div className="absolute inset-0 bg-white opacity-20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-out" />
                )}
                <span className="relative z-10 flex items-center gap-1.5 text-xs sm:text-sm">
                  <Download size={16} />
                  {item.downloadButtonText}
                </span>
                {item.isDownloadActive && (
                  <ChevronRight size={16} className="relative z-10 opacity-70 group-hover/btn:translate-x-1 transition-transform" />
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      </div>
    </PageWithAdsLayout>
  );
}
