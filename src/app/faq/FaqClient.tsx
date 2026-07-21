"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, MessageCircleQuestion } from "lucide-react";
import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";
import FAQItem from "@/components/FAQItem";

const faqs = [
  {
    category: "General & Usage",
    questions: [
      {
        q: "What does labelprime do?",
        a: "labelprime is a suite of web-based tools designed for e-commerce sellers in India. It automatically crops, sorts, and organizes shipping labels (PDFs) from platforms like Meesho, Flipkart, and Amazon, saving sellers hours of manual work."
      },
      {
        q: "Do I need to install any software?",
        a: "No! labelprime is 100% web-based. You do not need to download or install any applications on your computer. It works directly in your web browser (Chrome, Safari, Edge, Firefox)."
      },
      {
        q: "Will my data be secure?",
        a: "Yes. In fact, it is the most secure method available. Our tools use WebAssembly to process your PDFs locally on your device. We never upload your customer shipping information or invoices to any cloud servers."
      }
    ]
  },
  {
    category: "Billing & Subscriptions",
    questions: [
      {
        q: "Is there a free trial?",
        a: "Yes, we offer a 7-day free trial on selected plans so you can thoroughly test our crop algorithms and sorting features with your specific printer setup before committing to a paid plan."
      },
      {
        q: "Do you offer refunds?",
        a: "Refunds are generally not offered for digital subscriptions since access is granted immediately. However, if our tool fails to process your standard labels due to a technical error on our end that we cannot fix within 5 days, we will process a refund. Please read our Refund Policy for full details."
      }
    ]
  },
  {
    category: "Technical Specifics",
    questions: [
      {
        q: "Why is the cropped PDF text sometimes blurry?",
        a: "labelprime utilizes vector extraction, meaning the barcodes and text should theoretically remain perfectly sharp. If they appear blurry, ensure your thermal printer settings are set to 'Halftone' or 'Dither' instead of solid black, and check that your printer head is clean."
      },
      {
        q: "What happens if a marketplace changes their PDF layout?",
        a: "E-commerce platforms occasionally update their label formats. When this happens, our engineering team is alerted immediately. We typically push an update to adjust the cropping coordinates within 24 to 48 hours."
      },
      {
        q: "Does this work on mobile devices?",
        a: "While the website is mobile-friendly, downloading and printing hundreds of thermal labels is inherently a desktop workflow. For the best experience, we strongly recommend using a laptop or desktop PC."
      }
    ]
  }
];

export default function FaqClient() {
  return (
    <PageWithAdsLayout>
      <div className="max-w-4xl mx-auto space-y-12">
        <section className="text-center space-y-4">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-medium">
            Everything you need to know about the product and billing.
          </p>
        </section>

        {/* AdSense In-Content Slot 1 */}
        <div className="w-full flex justify-center my-8">
          <div id="ad-in-content-faq-1" className="bg-slate-50 dark:bg-slate-900 rounded-xl flex items-center justify-center text-xs text-slate-400 min-h-[90px] w-full max-w-[728px] border border-slate-100">
            <span className="opacity-50">Advertisement</span>
          </div>
        </div>

        <section className="space-y-8">
          {faqs.map((category, catIdx) => (
            <div key={catIdx} className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2">
                {category.category}
              </h2>
              <div className="space-y-4">
                {category.questions.map((faq, qIdx) => (
                  <FAQItem
                    key={qIdx}
                    question={faq.q}
                    answer={faq.a}
                  />
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </PageWithAdsLayout>
  );
}
