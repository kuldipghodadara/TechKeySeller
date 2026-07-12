"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Info, Check } from "lucide-react";
import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";

export default function PrivacyPage() {
  return (
    <PageWithAdsLayout>
      <div className="max-w-4xl mx-auto space-y-8">
      <section className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
        <p className="text-slate-500 font-medium">Last updated: June 2026</p>
      </section>

      <section className="bg-white border border-slate-200/80 p-8 rounded-[2rem] shadow-sm space-y-6 text-slate-600 leading-relaxed text-sm sm:text-base">
        <div className="flex gap-3 bg-blue-50 border border-blue-100 rounded-xl p-4 text-blue-800 mb-6 items-start">
          <Info size={20} className="shrink-0 mt-0.5" />
          <p className="text-xs font-semibold">
            Important: Your files NEVER upload to any remote server. All PDF processing and cropping calculations are executed entirely within your local web browser session using WebAssembly (WASM).
          </p>
        </div>

        <h3 className="text-lg font-bold text-slate-900">1. Information We Collect</h3>
        <p>
          We do not collect, store, or transmit any document files or order data uploaded to our crop utility page. Since all computations are performed client-side, your customers' addresses, tracking details, invoice amounts, and order SKUs remain strictly on your local machine.
        </p>

        <h3 className="text-lg font-bold text-slate-900">2. Cookies and Analytics</h3>
        <p>
          We may use minimal session cookies or local analytics tags to track performance, page load times, and error logs to improve the SaaS application user experience. No personal identifying information is stored or shared.
        </p>

        <h3 className="text-lg font-bold text-slate-900">3. Contacting Support</h3>
        <p>
          If you contact us via email or submit a form on our support route, we collect your name, email address, phone number, and message text to resolve your inquiry.
        </p>

        <h3 className="text-lg font-bold text-slate-900">4. Third-Party Connections</h3>
        <p>
          Our web application has billing integrations or API references. We do not control the data collections of external sites (such as Vercel API networks or payment gateways). Please check their respective privacy notices.
        </p>
      </section>
      </div>
    </PageWithAdsLayout>
  );
}
