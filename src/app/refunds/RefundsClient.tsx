"use client";

import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";

export default function RefundsPage() {
  return (
    <PageWithAdsLayout>
      <div className="max-w-4xl mx-auto space-y-8">
      <section className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900">Refund Policy</h1>
        <p className="text-slate-500 font-medium">Last updated: June 2026</p>
      </section>

      <section className="bg-white border border-slate-200/80 p-8 rounded-[2rem] shadow-sm space-y-6 text-slate-600 leading-relaxed text-sm sm:text-base">
        <h3 className="text-lg font-bold text-slate-900">1. Free Trial</h3>
        <p>
          We offer a 7-day free trial on selected plans to allow sellers to test the crop coordinates and label rendering. We encourage all users to fully test the service prior to upgrading to premium.
        </p>

        <h3 className="text-lg font-bold text-slate-900">2. Refund Eligibility</h3>
        <p>
          Since subscription services are immediately activated upon purchase, refunds are generally not provided. However, if you experience technical issues where our PDF processor fails and our customer service team cannot resolve the problem within 5 business days, you may request a refund.
        </p>

        <h3 className="text-lg font-bold text-slate-900">3. Contacting support for refund</h3>
        <p>
          To submit a request, please contact our support team at <a href="mailto:techkeyseller@gmail.com" className="text-primary hover:underline">techkeyseller@gmail.com</a> with your transaction receipt, registered email, and a description of the technical error.
        </p>
      </section>
      </div>
    </PageWithAdsLayout>
  );
}
