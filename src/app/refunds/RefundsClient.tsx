"use client";

import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";

export default function RefundsPage() {
  return (
    <PageWithAdsLayout>
      <div className="max-w-4xl mx-auto space-y-8 py-12 px-4">
        <section className="text-center space-y-4">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">Refund Policy</h1>
          <p className="text-slate-500 font-medium">Last updated: June 2026</p>
        </section>

        <section className="bg-white border border-slate-200/80 p-8 sm:p-12 rounded-[2.5rem] shadow-sm space-y-8 text-slate-600 leading-relaxed">
          
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">1. Commitment to Quality and Evaluation</h2>
            <p>At LabelPrime, we build robust, high-performance software designed to optimize e-commerce logistics. Because software environments differ (browsers, operating systems, printer drivers), we highly encourage all prospective users to thoroughly evaluate our tools using the free tier or any available free trial periods before committing to a paid subscription.</p>
            <p>By offering a free tier, we ensure that you can verify the compatibility of our WebAssembly parsing engine with your specific e-commerce platform outputs (Amazon Seller Flex, Flipkart Smart Fulfillment, Meesho, etc.) and your physical thermal printer hardware.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">2. General Non-Refundable Policy for Digital Goods</h2>
            <p>LabelPrime is classified as a SaaS (Software as a Service) digital product. Upon successful payment for a premium subscription, your account is instantly provisioned with access to advanced algorithms, unlimited processing limits, and premium features (like Excel manifest generation and multi-variable sorting matrices).</p>
            <p>Due to the immediate access to these digital goods and the inability to "return" software usage, <strong>all sales are generally considered final, and we do not offer refunds for "buyer's remorse" or failure to cancel a subscription before the renewal date.</strong></p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">3. Exceptional Circumstances for Refunds</h2>
            <p>While our general policy is strict, we maintain a commitment to fairness. We will process a full or partial refund under the following exceptional circumstances:</p>
            <ul className="list-disc pl-6 space-y-3">
              <li><strong>Critical Technical Failure:</strong> If a core feature of the software (e.g., Amazon PDF cropping) completely fails to function as advertised on a supported browser (latest Chrome/Edge) and our engineering team cannot provide a workaround or deploy a fix within 5 business days of your detailed bug report.</li>
              <li><strong>Billing Errors:</strong> In the rare event of a duplicate charge caused by our payment gateway, we will immediately refund the erroneous secondary transaction.</li>
              <li><strong>Service Discontinuation:</strong> If LabelPrime ceases operations or permanently removes a critical feature that was heavily advertised during your time of purchase, a prorated refund will be issued for the remainder of your subscription term.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">4. Exclusions (When Refunds Will Be Denied)</h2>
            <p>To maintain transparency, please note that refunds will be strictly denied in the following situations:</p>
            <ul className="list-disc pl-6 space-y-3">
              <li><strong>Platform Changes:</strong> E-commerce giants (Amazon, Flipkart, etc.) frequently change the layout of their shipping PDFs without warning. If an e-commerce platform alters their PDF structure, our tool may temporarily fail to crop accurately. This is considered an external dependency failure, not a defect in our software. We actively monitor these changes and typically deploy algorithmic updates within 24-48 hours. Temporary downtime due to external PDF structure changes is not grounds for a refund.</li>
              <li><strong>User Hardware Issues:</strong> Inability to print correctly due to faulty thermal printers, missing printer drivers, or incorrect operating system print spooler settings.</li>
              <li><strong>Violation of Terms:</strong> Accounts suspended for violating our Terms of Service (e.g., attempting to reverse engineer the code or sharing credentials across multiple warehouse facilities).</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900">5. Refund Request Procedure</h2>
            <p>If you believe your situation qualifies for a refund under our exceptional circumstances policy, please initiate a request by contacting our billing support team:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Email: <a href="mailto:techkeyseller@gmail.com" className="text-blue-600 hover:underline">techkeyseller@gmail.com</a></li>
              <li>Include your registered email address.</li>
              <li>Include your transaction ID or invoice number.</li>
              <li>Provide a detailed technical explanation of the issue, including screenshots or sample PDFs demonstrating the failure.</li>
            </ul>
            <p className="mt-4">Our engineering and billing teams will review your case. If approved, the refund will be processed back to your original method of payment within 5 to 7 business days.</p>
          </div>

        </section>
      </div>
    </PageWithAdsLayout>
  );
}
