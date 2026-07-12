"use client";

import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";

export default function TermsPage() {
  return (
    <PageWithAdsLayout>
      <div className="max-w-4xl mx-auto space-y-8">
      <section className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900">Terms of Service</h1>
        <p className="text-slate-500 font-medium">Last updated: June 2026</p>
      </section>

      <section className="bg-white border border-slate-200/80 p-8 rounded-[2rem] shadow-sm space-y-6 text-slate-600 leading-relaxed text-sm sm:text-base">
        <h3 className="text-lg font-bold text-slate-900">1. Acceptance of Terms</h3>
        <p>
          By accessing and using labelprime's tools, services, and websites, you agree to comply with and be bound by these terms. If you do not agree, please do not use the service.
        </p>

        <h3 className="text-lg font-bold text-slate-900">2. Licensing and Service Use</h3>
        <p>
          We provide tool systems to crop and organize shipping PDF files. You agree to use these tools only for lawful business operations. Any attempt to modify, resell, or distribute the raw tool packages without authorization is prohibited.
        </p>

        <h3 className="text-lg font-bold text-slate-900">3. Local File Safety</h3>
        <p>
          You remain solely responsible for the safety of files uploaded to your browser. labelprime holds no responsibility for lost documents, failed label prints, or delivery errors.
        </p>

        <h3 className="text-lg font-bold text-slate-900">4. Modifications to Service</h3>
        <p>
          We reserve the right to modify pricing structures, subscription plans, and features at any time. Active subscriptions will remain valid under the agreements made during purchase.
        </p>
      </section>
      </div>
    </PageWithAdsLayout>
  );
}
