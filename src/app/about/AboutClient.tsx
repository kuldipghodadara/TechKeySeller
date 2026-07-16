"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Zap, Globe, Sparkles } from "lucide-react";
import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";

export default function AboutPage() {
  return (
    <PageWithAdsLayout>
      <div className="space-y-16 max-w-5xl mx-auto">
      
      {/* HERO SECTION */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 border border-blue-200 text-xs font-bold text-blue-600 uppercase tracking-wider"
        >
          Our Story
        </motion.div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          About labelprime
        </h1>
        <p className="text-base sm:text-lg text-slate-600 font-medium">
          Empowering Indian marketplace sellers with lightning-fast automation. Spend less time on printing invoices and more time growing sales.
        </p>
      </section>

      {/* CORE INTRO & MISSION */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
            We Build Software for Modern E-commerce Logistics
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            labelprime was founded with a single mission: to eliminate the daily manual hassle of order processing. E-commerce platforms like Meesho and Flipkart export shipping labels in layouts that require manual cutting, scaling, or printing adjustment. This burns hours and increases package errors.
          </p>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Our sandbox-optimized web tools perform heavy calculations directly in the user's browser. With zero external server delays and absolute data safety, we enable instant cropping of thousands of labels to a standard 4x4 thermal format.
          </p>
        </div>
        <div className="relative">
          <div className="absolute inset-0 rounded-[2rem] blur-2xl -z-10" style={{ background: 'linear-gradient(to top right, rgba(37, 99, 235, 0.1), rgba(139, 92, 246, 0.15))' }} />
          <div className="bg-white border border-slate-200/80 p-8 rounded-[2rem] shadow-xl space-y-6">
            <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
              <Sparkles className="text-secondary" size={20} />
              Our Core Promises
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 size={12} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">100% Client-Side Privacy</h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">Your customer information and order logs never leave your device.</p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <div className="w-5 h-5 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Zap size={12} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Instant Execution</h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">WASM rendering ensures cropping completes in milliseconds in the web page.</p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck size={12} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">High Reliability</h4>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">No watermark, no distortion. Pixel-perfect label sizing matching standard thermal labels.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* STATS BANNER */}
      <section className="bg-slate-900 rounded-[2.5rem] p-8 sm:p-12 text-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl" style={{ backgroundColor: 'rgba(37, 99, 235, 0.1)' }} />
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="space-y-1">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-primary">500+</h3>
            <p className="text-xs font-semibold text-slate-400 uppercase">Registered Sellers</p>
          </div>
          <div className="space-y-1 border-t sm:border-t-0 sm:border-l sm:border-r border-slate-800 pt-6 sm:pt-0">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-secondary">10M+</h3>
            <p className="text-xs font-semibold text-slate-400 uppercase">Labels Cropped</p>
          </div>
          <div className="space-y-1 border-t sm:border-t-0 pt-6 sm:pt-0">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-accent">99.9%</h3>
            <p className="text-xs font-semibold text-slate-400 uppercase">Uptime & Accuracy</p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="space-y-10">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 text-center">Our Design Philosophy</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto">
              <Zap size={22} />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Speed Above All</h3>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              We design tool pipelines that cut steps. Drag, drop, click, print. Minimizing UI friction means maximizing packaging throughput.
            </p>
          </div>
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mx-auto">
              <ShieldCheck size={22} />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Data Confidentiality</h3>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Your customer shipping details never interact with remote servers. Everything runs strictly in sandbox environments.
            </p>
          </div>
          <div className="bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm text-center space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <Globe size={22} />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Continuous Support</h3>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              E-commerce platform file templates change, and we pivot instantly. We adjust crop coordinates proactively to match revisions.
            </p>
          </div>
        </div>
      </section>

      </div>
    </PageWithAdsLayout>
  );
}
