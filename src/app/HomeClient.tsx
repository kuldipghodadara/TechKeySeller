"use client";

import AdResponsive from '@/components/ads/AdResponsive';
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { LazyMotion, domAnimation, m } from "framer-motion";
import { platforms } from "@/config/platforms";
import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";
import {
  Zap, ArrowRight
} from "lucide-react";

// Dynamically import the below the fold content to drastically reduce initial JS bundle size
const HomeBelowTheFold = dynamic(() => import('@/components/home/HomeBelowTheFold'), { ssr: true });



const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export default function HomePage() {
  return (
    <PageWithAdsLayout>
      <LazyMotion features={domAnimation}>
        <div className="space-y-24 sm:space-y-32">

          {/* 1. HERO SECTION */}
          <section className="relative pt-4 sm:pt-12 pb-8 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full blur-3xl -z-10" style={{ backgroundColor: 'rgba(37, 99, 235, 0.1)' }} />
            <div className="absolute top-1/3 right-10 w-96 h-96 rounded-full blur-3xl -z-10" style={{ backgroundColor: 'rgba(139, 92, 246, 0.1)' }} />

            <div className="flex-1 text-left space-y-6 max-w-2xl">
              <m.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-xs font-semibold text-blue-800"
              >
                <Zap size={14} className="animate-pulse" />
                <span>The #1 eCommerce Utility Tool in India</span>
              </m.div>

              <m.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]"
              >
                Automate Your <br />
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundImage: 'linear-gradient(to right, #2563eb, #8b5cf6, #d946ef)' }}>
                  Marketplace Operations
                </span>
              </m.h1>

              <m.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg sm:text-xl text-slate-600 font-medium leading-relaxed"
              >
                labelprime is the ultimate shipping label crop tool for Meesho, Flipkart, and Amazon sellers. Process, sort, filter, and manage thousands of labels in seconds with 100% client-side data privacy. Increase your warehouse efficiency by over 400% today.
              </m.p>
            </div>

            <m.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 w-full max-w-lg lg:max-w-xl relative"
            >
              <div className="flex flex-wrap gap-4 justify-center w-full mt-8 lg:mt-0">
                {/* Flipkart */}
                <Link href="/flipkart" className="w-full sm:w-auto">
                  <m.div
                    animate={{ y: [0, -6, 0], rotate: [0, 1, -1, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    whileHover={{ scale: 1.05, y: -4, rotate: 0 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 p-4 flex items-center justify-center gap-4 cursor-pointer"
                  >
                    <m.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
                      <Image src="/flipkart.png" alt="Flipkart Label Crop Tool" width={48} height={48} className="object-contain" priority />
                    </m.div>
                    <span className="font-bold text-slate-800 text-base">Flipkart Label Crop</span>
                  </m.div>
                </Link>

                {/* Meesho */}
                <Link href="/meesho" className="w-full sm:w-auto">
                  <m.div
                    animate={{ y: [0, -8, 0], rotate: [0, -1.5, 1.5, 0] }}
                    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
                    whileHover={{ scale: 1.05, y: -4, rotate: 0 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 p-4 flex items-center justify-center gap-4 cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center shrink-0">
                      <m.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut", delay: 0.2 }}>
                        <Image src="/Meesho_Logo_Full.png" alt="Meesho Label Crop Tool" width={36} height={36} className="object-contain" priority />
                      </m.div>
                    </div>
                    <span className="font-bold text-slate-800 text-base">Meesho Label Crop</span>
                  </m.div>
                </Link>

                {/* Amazon */}
                <Link href="/amazon" className="w-full sm:w-auto">
                  <m.div
                    animate={{ y: [0, -5, 0], rotate: [0, 1.5, -1, 0] }}
                    transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
                    whileHover={{ scale: 1.05, y: -4, rotate: 0 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 p-4 flex items-center justify-center gap-4 cursor-pointer"
                  >
                    <m.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 0.4 }}>
                      <Image src="/amazon.png" alt="Amazon Label Crop Tool" width={48} height={48} className="object-contain" priority />
                    </m.div>
                    <span className="font-bold text-slate-800 text-base">Amazon Label Crop</span>
                  </m.div>
                </Link>
              </div>
            </m.div>
          </section>

          <AdResponsive adSlot="ad-in-content-1" />

          {/* 2. PLATFORM CARDS (SUPPORTED MARKETPLACES) */}
          <section className="space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
                Supported Marketplaces
              </h2>
              <p className="text-base sm:text-lg text-slate-600 font-medium">
                Choose your marketplace platform below. Our specialized algorithms understand the exact layout of each marketplace's shipping labels, ensuring pixel-perfect crops every time.
              </p>
            </div>

            <m.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {platforms.map((card, idx) => (
                <m.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className={`bg-white p-8 rounded-[2rem] border border-slate-200/80 shadow-md flex flex-col justify-between ${card.colors.border}`}
                >
                  <div className="space-y-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="relative w-full h-24 flex items-center justify-center select-none">
                        <div className="relative w-32 h-20">
                          <Image src={card.logoSrc} alt={`${card.name} Shipping Label Tool`} fill sizes="128px" className="object-contain" priority />
                        </div>
                      </div>
                      <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">{card.name}</h3>
                    </div>
                    <ul className="space-y-2.5 text-xs font-semibold text-slate-600 pl-2">
                      {card.homeBullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-center gap-2">
                          <span className="text-slate-400 shrink-0 select-none font-sans">•</span>
                          <span>{bullet.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-8 border-t border-slate-100 pt-4 flex items-center justify-center gap-3 text-xs font-bold">
                    {card.isReadMoreActive ? (
                      <Link 
                        href={card.route} 
                        className="text-primary hover:text-secondary transition-colors inline-flex items-center gap-1"
                        aria-label={`Go to ${card.name} Tool`}
                      >
                        Go to Tool <ArrowRight size={14} />
                      </Link>
                    ) : (
                      <span className="text-slate-400 cursor-not-allowed">Coming Soon</span>
                    )}
                  </div>
                </m.div>
              ))}
            </m.div>
          </section>

          {/* ALL BELOW THE FOLD CONTENT DEFERRED */}
          <HomeBelowTheFold />
          
        </div>
      </LazyMotion>
    </PageWithAdsLayout>
  );
}
