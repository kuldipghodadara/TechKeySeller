"use client";

import { platforms } from "@/config/platforms";
import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function ReadMoreClient({ platformId }: { platformId: string }) {
  const platform = platforms.find((p) => p.id === platformId);

  if (!platform) {
    return notFound();
  }

  return (
    <div className="w-full max-w-5xl mx-auto py-10 px-4 sm:px-6 relative">
      <Link 
        href="/" 
        className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors mb-8 font-medium text-sm"
      >
        <ArrowLeft size={16} />
        Back to Home
      </Link>

      <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 shadow-xl border border-slate-100 overflow-hidden relative">
        {/* Glow */}
        <div className={`absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br ${platform.colors.gradient} rounded-full opacity-5 blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none`} />

        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start mb-12 relative z-10">
          <div className="relative w-40 h-28 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center p-4 shadow-sm shrink-0">
            <Image
              src={platform.logoSrc}
              alt={platform.desktopName}
              fill
              sizes="160px"
              className="object-contain p-3"
              priority
            />
          </div>
          <div className="text-center md:text-left space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {platform.name} <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-600 font-light">Features</span>
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
              Everything you need to automate, sort, and process your {platform.name} orders efficiently and securely.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {platform.homeBullets.map((bullet, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] transition-all flex flex-col space-y-5 cursor-default"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${platform.colors.bgLight} ${platform.colors.text}`}>
                {idx + 1}
              </div>
              <div className="space-y-3">
                <h3 className="font-bold text-slate-900 text-lg leading-snug">
                  {bullet.text.replace(/\.$/, '')}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Automated {bullet.type} module to streamline your {platform.name} workflow and manage your operations.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
