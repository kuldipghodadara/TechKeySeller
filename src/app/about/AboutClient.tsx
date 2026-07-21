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

      {/* AdSense In-Content Slot 1 */}
      <div className="w-full flex justify-center my-8">
        <div id="ad-in-content-about-1" className="bg-slate-50 dark:bg-slate-900 rounded-xl flex items-center justify-center text-xs text-slate-400 min-h-[90px] w-full max-w-[728px] border border-slate-100">
          <span className="opacity-50">Advertisement</span>
        </div>
      </div>

      {/* THE PROBLEM WE SOLVE DEEP DIVE */}
      <section className="space-y-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">The E-commerce Logistics Bottleneck</h2>
          <p className="text-slate-600 font-medium">Why we built LabelPrime and why sellers desperately need it.</p>
        </div>
        <div className="bg-white rounded-3xl border border-slate-200/70 shadow-sm p-8 sm:p-12 text-slate-700 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-sm font-bold">!</span>
                The Traditional Nightmare
              </h3>
              <p className="text-sm leading-relaxed">
                When a seller on Meesho or Flipkart receives 1,000 orders, the platform generates a massive PDF file containing standard A4 pages. Half the page is an invoice, and the other half is a shipping label. Sending this directly to a modern 4x6 thermal printer results in shrunken, unreadable barcodes. Sellers are forced to manually crop pages using generic PDF software, wasting hours of manpower every single day and delaying dispatch schedules.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm font-bold">✓</span>
                The LabelPrime Automation
              </h3>
              <p className="text-sm leading-relaxed">
                We engineered a completely automated solution. You drag the unformatted A4 PDF into our browser tool. Within seconds, our specialized algorithms identify the courier, extract the SKUs, sort the orders logically to optimize warehouse walking paths, crop away all invoices, and generate a continuous stream of perfectly sized 4x6 labels. A 3-hour manual process is reduced to 3 seconds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECURITY & COMPLIANCE SECTION */}
      <section className="bg-slate-50 rounded-3xl border border-slate-200/70 p-8 sm:p-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto">
              <ShieldCheck size={32} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Uncompromising Data Security</h2>
            <p className="text-slate-600">Your customer data is your most valuable asset. We protect it with Zero-Upload architecture.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-2">WebAssembly (WASM) Engine</h4>
              <p className="text-sm text-slate-600">Unlike traditional PDF splitters that force you to upload documents to a remote server, LabelPrime executes all C++ processing logic directly inside your local web browser. The files never leave your computer.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-2">GDPR & DPDP Compliant</h4>
              <p className="text-sm text-slate-600">Because no PII (Personally Identifiable Information) is ever transmitted over the network or stored in databases, our tool inherently complies with the strictest global data protection regulations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* DETAILED MISSION & VISION (SEO Enhancement) */}
      <section className="bg-white rounded-3xl border border-slate-200/70 shadow-sm p-8 sm:p-12 space-y-6 text-slate-700">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 border-b border-slate-100 pb-4">Our Vision for Indian E-commerce</h2>
        <div className="space-y-4 leading-relaxed">
          <p>
            At labelprime, we recognize that the backbone of the modern Indian economy is the individual e-commerce seller and the small-to-medium enterprise (SME). Platforms like Amazon India, Flipkart, and Meesho have democratized retail, allowing anyone with a product to reach millions of consumers. However, the operational logistics required to fulfill hundreds or thousands of orders daily can quickly overwhelm a growing business.
          </p>
          <p>
            Our vision is to build a comprehensive suite of digital tools that automate the most tedious aspects of e-commerce fulfillment. We believe that technology should work for the seller, not the other way around. By focusing on critical pain points—like PDF label cropping, SKU sorting, courier segregation, and invoice generation—we empower sellers to scale their operations without needing to exponentially increase their warehouse headcount.
          </p>
          <p>
            We are particularly proud of our commitment to data privacy. In an era where data breaches are common, labelprime’s architecture ensures that your sensitive buyer data (names, addresses, phone numbers) is never transmitted to a central server for processing. Our tools leverage WebAssembly to process complex PDF manipulations locally on your machine, providing enterprise-grade security for sellers of all sizes.
          </p>
        </div>
      </section>

      {/* AdSense In-Content Slot 2 */}
      <div className="w-full flex justify-center my-8">
        <div id="ad-in-content-about-2" className="bg-slate-50 dark:bg-slate-900 rounded-xl flex items-center justify-center text-xs text-slate-400 min-h-[90px] w-full max-w-[728px] border border-slate-100">
          <span className="opacity-50">Advertisement</span>
        </div>
      </div>

      </div>
    </PageWithAdsLayout>
  );
}
