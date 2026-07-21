"use client";

import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";

export default function PrivacyPage() {
  return (
    <PageWithAdsLayout>
      <div className="max-w-4xl mx-auto space-y-8 py-12 px-4">
        <section className="text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">Privacy Policy</h1>
          <p className="text-slate-500 font-medium">Last updated: June 2026</p>
        </section>

        <section className="bg-white border border-slate-200/80 p-8 sm:p-12 rounded-[2.5rem] shadow-sm space-y-8 text-slate-600 leading-relaxed">
          
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">1. Introduction to Our Privacy Commitment</h2>
            <p>At LabelPrime ("we," "our," or "us"), we are deeply committed to protecting the privacy and security of our users ("you," "your," or "sellers"). We understand that as an e-commerce seller operating on platforms like Amazon, Flipkart, and Meesho, you handle sensitive Personally Identifiable Information (PII) of your end-customers. Our software architecture is explicitly designed to minimize our access to this data, prioritizing a client-side execution model that keeps your business data on your local device. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website (www.labelprime.in) or use our LabelPrime application.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">2. The "Zero-Upload" PDF Processing Architecture</h2>
            <p>It is crucial to understand how our core product operates. When you use the LabelPrime tool to parse, crop, sort, or manipulate shipping labels (PDF files) downloaded from e-commerce marketplaces, <strong>your PDF files are never uploaded to our servers</strong>.</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Local Processing:</strong> We utilize advanced WebAssembly (WASM) and browser-based JavaScript APIs to process the documents locally within your browser's memory sandbox.</li>
              <li><strong>Zero Data Retention:</strong> Because the processing happens locally, we do not have the technical ability to read, store, or copy the customer names, addresses, phone numbers, or product details contained within your shipping labels.</li>
              <li><strong>Compliance Support:</strong> This architecture helps you, the seller, maintain compliance with strict data protection regulations (like the Digital Personal Data Protection Act, 2023 in India, and the GDPR) as well as the strict Terms of Service enforced by marketplaces like Amazon regarding the handling of customer PII.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">3. Information We Do Collect</h2>
            <p>While we do not touch your shipping data, we do collect information necessary to operate our business and provide you with account services:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Account Information:</strong> When you register for an account, we collect your name, email address, phone number, and password (which is securely hashed using industry-standard bcrypt algorithms).</li>
              <li><strong>Billing Information:</strong> If you purchase a premium subscription, our third-party payment processors (e.g., Razorpay, Stripe) will collect your billing details. We do not store your full credit card numbers on our servers.</li>
              <li><strong>Usage Analytics:</strong> We collect anonymized, aggregated telemetry data regarding how our application is used. This includes which tools are accessed (e.g., "Amazon Cropper" vs. "Meesho Cropper"), the frequency of use, browser type, and operating system. This helps us prioritize feature development.</li>
              <li><strong>Support Communications:</strong> If you contact our customer support team, we retain the contents of those communications to assist you effectively.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">4. How We Use Your Information</h2>
            <p>The information we collect is used strictly for the following operational purposes:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>To create, maintain, and secure your account.</li>
              <li>To process your transactions and send related information, including confirmations and invoices.</li>
              <li>To provide customer support and respond to your inquiries.</li>
              <li>To send administrative messages, security alerts, and technical notices.</li>
              <li>To monitor and analyze trends, usage, and activities in connection with our services to improve user experience.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">5. Third-Party Advertising and Cookies</h2>
            <p>LabelPrime uses cookies and similar tracking technologies to track activity on our service and hold certain information. We also partner with third-party ad networks, primarily Google AdSense, to display advertising on our free-tier pages.</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Google AdSense:</strong> Google, as a third-party vendor, uses cookies (including the DoubleClick cookie) to serve ads on our site based on a user's prior visits to our website or other websites on the Internet.</li>
              <li><strong>Opt-Out:</strong> Users may opt-out of personalized advertising by visiting Google's Ads Settings.</li>
              <li><strong>Analytics:</strong> We use Google Analytics to understand website traffic. You can opt-out of Google Analytics by installing the Google Analytics opt-out browser add-on.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">6. Data Security Practices</h2>
            <p>We implement commercially reasonable technical, administrative, and physical security measures designed to protect your account information from unauthorized access, disclosure, alteration, or destruction. This includes enforcing HTTPS (TLS 1.2+) for all data in transit and utilizing secure, audited cloud infrastructure (like AWS or Vercel) for our database and application hosting.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">7. Changes to This Privacy Policy</h2>
            <p>We may update this Privacy Policy from time to time in response to changing legal, technical, or business developments. When we update our Privacy Policy, we will take appropriate measures to inform you, consistent with the significance of the changes we make. We will obtain your consent to any material Privacy Policy changes if and where this is required by applicable data protection laws.</p>
          </div>
          
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900">8. Contact Us</h2>
            <p>If you have any questions or concerns about this Privacy Policy or our data practices, please contact our Data Protection Officer at:</p>
            <p className="font-bold text-slate-800">Email: <a href="mailto:techkeyseller@gmail.com" className="text-blue-600 hover:underline">techkeyseller@gmail.com</a></p>
          </div>

        </section>
      </div>
    </PageWithAdsLayout>
  );
}
