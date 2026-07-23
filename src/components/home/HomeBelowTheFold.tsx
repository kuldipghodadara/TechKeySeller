"use client";

import { Check, Shield, Percent, Headphones, FileKey, Search, Download, Zap, Crop, ArrowUpDown, Truck, FileSpreadsheet, Layers, ShieldCheck } from "lucide-react";
import FAQItem from "@/components/FAQItem";

// Existing Data structures moved from HomeClient.tsx to defer their load
const features = [
  { icon: Zap, title: "Bulk Order Processing", desc: "Process thousands of marketplace orders in a single click without freezing your browser. Zero limits on the number of PDFs you can handle.", color: "from-blue-500 to-indigo-500" },
  { icon: Crop, title: "Precision PDF Cropping", desc: "Automatically crop marketplace shipping labels to standard 4x6 inch thermal printer dimensions, removing unnecessary white space and saving thermal roll costs.", color: "from-purple-500 to-pink-500" },
  { icon: Download, title: "Instant Local Download", desc: "Get your processed files immediately. Because all operations happen in your browser's memory, downloads trigger instantly without server delays.", color: "from-emerald-500 to-teal-500" },
  { icon: ArrowUpDown, title: "Smart SKU Sorting", desc: "Automatically sort your orders based on product SKU. This allows warehouse staff to pick the same product in bulk, drastically reducing packaging errors.", color: "from-amber-500 to-orange-500" },
  { icon: Truck, title: "Courier Wise Segregation", desc: "Organize labels according to delivery partners (Delhivery, XpressBees, Ecom Express). Accelerate the handover process when dispatch vehicles arrive.", color: "from-blue-600 to-cyan-500" },
  { icon: FileSpreadsheet, title: "Automated Excel Reports", desc: "Instantly export comprehensive summary and audit reports to CSV or Excel formats, allowing seamless reconciliation of shipped vs. returned orders.", color: "from-pink-500 to-rose-500" },
  { icon: Layers, title: "Blank Page Removal", desc: "Intelligently detect and remove blank pages or irrelevant instruction sheets that marketplaces often insert, ensuring your thermal printer doesn't waste paper.", color: "from-indigo-500 to-violet-500" },
  { icon: ShieldCheck, title: "100% Data Privacy", desc: "Military-grade privacy through client-side WebAssembly execution. Your customer data, shipping addresses, and PDFs are never uploaded to any server.", color: "from-emerald-400 to-green-600" }
];

const stats = [
  { val: "15M+", label: "Labels Processed", desc: "And counting daily" },
  { val: "500+", label: "Active eCommerce Sellers", desc: "Across India rely on us" },
  { val: "100%", label: "Client-Side Privacy", desc: "Zero data uploaded" },
  { val: "24x7", label: "Automated Workflow", desc: "Always online, always fast" }
];

const faqs = [
  {
    q: "What exactly does labelprime do for eCommerce sellers?",
    a: "labelprime is an advanced shipping label automation suite designed for Indian eCommerce sellers operating on platforms like Meesho, Flipkart, and Amazon. It takes the raw, unformatted PDF labels downloaded from seller dashboards and automatically crops them into print-ready 4x6 thermal dimensions. Furthermore, it intelligently reads the label data to sort orders by SKU, courier company, and zone, allowing you to streamline warehouse dispatch operations and minimize packaging errors."
  },
  {
    q: "Is it safe to upload my shipping labels containing customer data?",
    a: "Absolutely. In fact, you aren't 'uploading' anything in the traditional sense. labelprime operates entirely within your local web browser utilizing a technology called WebAssembly. Your PDF files, containing sensitive customer addresses and phone numbers, never leave your computer. We do not have servers that store, read, or process your files, guaranteeing 100% compliance with data privacy standards."
  },
  {
    q: "How does the SKU and Courier sorting feature save time?",
    a: "When you download hundreds of labels, they are often mixed up. Packing mixed orders requires warehouse staff to constantly move around to pick different products. labelprime's SKU sorting groups identical products together, so a packer can pack 50 identical t-shirts in one go. Courier sorting separates the final packages by logistics partner, so when the Delhivery or XpressBees truck arrives, their specific packages are already grouped and ready for scanning."
  },
  {
    q: "Which marketplaces are currently supported?",
    a: "We currently provide robust, fully-tested support for Meesho and Flipkart shipping labels, accommodating their specific barcode layouts and text structures. We also offer tools for Amazon label cropping and are actively developing support for Myntra and other regional eCommerce platforms."
  }
];

export default function HomeBelowTheFold() {
  return (
    <>
      {/* WHAT IS LABELPRIME & WHY USE IT */}
      <section className="space-y-12 max-w-4xl mx-auto px-4 text-slate-700">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6">What is LabelPrime?</h2>
          <div className="space-y-6 text-left">
            <p className="text-lg leading-relaxed">
              LabelPrime is a revolutionary, cloud-based SaaS application tailored specifically for Indian eCommerce vendors operating on high-volume platforms like Meesho, Flipkart, and Amazon. If you are struggling with processing hundreds or thousands of marketplace orders daily, downloading raw A4 PDF sheets, and manually configuring thermal printer dimensions, LabelPrime is your automated solution. We bridge the gap between complex digital marketplace outputs and physical warehouse fulfillment.
            </p>
            <p className="text-lg leading-relaxed">
              We eliminate the tedious manual labor of eCommerce logistics. By simply dragging and dropping your unformatted marketplace shipping PDFs into our tool, LabelPrime instantly reads, parses, crops, and sorts your documents. You get perfectly formatted A6 (4x6 inch) thermal labels ready for instant printing, alongside comprehensive Excel CSV reports for order tracking. This transformation turns a multi-hour data entry task into a seamless, five-second automated process.
            </p>
            <h3 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Why LabelPrime is Essential for Your Business</h3>
            <p className="text-lg leading-relaxed">
              In the highly competitive world of online retail, speed and accuracy are the defining metrics of success. When a major sale event triggers a sudden influx of 5,000 orders, traditional manual label cropping will completely paralyze your dispatch team. Manual errors—such as packing the wrong SKU into a box or mixing up courier bags—lead to devastating customer reviews, marketplace penalties, and costly return shipping fees. LabelPrime’s proprietary SKU and Courier sorting algorithms actively prevent these errors by grouping identical items and segregating them by logistics partners (e.g., Delhivery, Ecom Express, XpressBees).
            </p>
            <p className="text-lg leading-relaxed">
              Furthermore, unlike traditional desktop software that requires expensive licenses, constant updates, and powerful hardware, LabelPrime operates entirely within your web browser. Utilizing advanced WebAssembly (WASM) technology, we bring enterprise-grade processing power directly to your local machine. This guarantees 100% data privacy—your customer names, phone numbers, and addresses never touch our servers—while delivering processing speeds that outpace cloud-based competitors. Whether you run a small boutique out of your home or a massive fulfillment center, LabelPrime scales instantly to meet your operational demands.
            </p>
          </div>
        </div>
      </section>

      {/* 3. IN-DEPTH FEATURES SECTION */}
      <section className="space-y-16 py-12">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6">Powerful Features Built for Sellers</h2>
          <p className="text-lg text-slate-600">
            We don't just crop PDFs. We provide an end-to-end operational upgrade for your warehouse. Discover why top sellers trust LabelPrime for their daily dispatch operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-300 group">
                <div className={`w-12 h-12 rounded-xl mb-6 flex items-center justify-center bg-gradient-to-br ${feat.color} text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{feat.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* AdSense In-Content Slot 2 */}
      <div className="w-full flex justify-center">
        <div id="ad-in-content-2" className="w-full">
          
        </div>
      </div>

      {/* 4. HOW IT WORKS */}
      <section className="bg-slate-50 rounded-[3rem] py-20 px-6 sm:px-12 border border-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">How LabelPrime Works</h2>
            <p className="text-lg text-slate-600">Three simple steps to transform your chaotic PDFs into streamlined logistics.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connector line for desktop */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-slate-200" />

            <div className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg border border-slate-100 mb-6 group-hover:border-primary transition-colors">
                <FileKey size={40} className="text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">1. Upload Raw PDF</h3>
              <p className="text-slate-600 text-sm">Download your shipping labels from Meesho, Flipkart, or Amazon and drop the raw, unedited A4 PDF directly into our tool.</p>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg border border-slate-100 mb-6 group-hover:border-primary transition-colors">
                <Search size={40} className="text-purple-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">2. Auto Processing</h3>
              <p className="text-slate-600 text-sm">Our WebAssembly engine instantly reads barcodes, crops the white space, and sorts the pages by your chosen parameters (SKU/Courier) securely in your browser.</p>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg border border-slate-100 mb-6 group-hover:border-primary transition-colors">
                <Download size={40} className="text-emerald-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">3. Print & Pack</h3>
              <p className="text-slate-600 text-sm">Instantly download the optimized A6 PDF ready for your thermal printer, along with a detailed Excel summary report for easy cross-checking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: WHY ECOMMERCE SELLERS CHOOSE US */}
      <section className="max-w-5xl mx-auto px-4 text-slate-700 py-12 space-y-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-6">Why Ecommerce Sellers Choose Us</h2>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto">
            LabelPrime isn't just a basic cropping tool; it's a comprehensive logistics partner. We understand the nuanced pain points of Indian eCommerce, from chaotic courier handovers to strict SLA deadlines. Here is why thousands of sellers trust us daily.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600"><Check size={20} /></span>
              Zero Server Latency
            </h3>
            <p className="leading-relaxed text-slate-600">
              Traditional cloud-based PDF processors require you to upload massive files to a remote server, wait in a processing queue, and then download the result. This wastes precious bandwidth and time. By executing all logic locally via WebAssembly, LabelPrime eliminates network latency entirely. Your labels are processed at the native speed of your CPU, allowing you to merge and crop 1,000 pages in mere seconds.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600"><Check size={20} /></span>
              Intelligent SKU Sorting
            </h3>
            <p className="leading-relaxed text-slate-600">
              Our proprietary sorting algorithm reads the barcodes and text embedded within the PDF to group orders by their Stock Keeping Unit (SKU). This allows your packing team to fulfill all orders for a specific product simultaneously, drastically reducing the physical movement required in the warehouse and plummeting your order defect rate.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600"><Check size={20} /></span>
              Comprehensive Data Privacy
            </h3>
            <p className="leading-relaxed text-slate-600">
              Customer data privacy is non-negotiable. Because our engine runs entirely inside your browser's sandbox, your shipping labels (which contain sensitive personally identifiable information like names, addresses, and phone numbers) are never transmitted across the internet. We provide an enterprise-level zero-trust architecture right out of the box.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600"><Check size={20} /></span>
              Continuous Marketplace Updates
            </h3>
            <p className="leading-relaxed text-slate-600">
              Marketplaces like Amazon, Flipkart, and Meesho frequently update their shipping label formats without warning, which breaks traditional macro scripts and basic cropping software. Our dedicated engineering team actively monitors these platforms. When a layout change occurs, we instantly deploy updated crop coordinates centrally, ensuring you never face a disrupted dispatch cycle.
            </p>
          </div>
        </div>
      </section>

      {/* 5. STATS / WHY CHOOSE US */}
      <section className="bg-slate-900 rounded-[2.5rem] py-16 px-6 sm:px-12 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full blur-3xl -z-10" style={{ backgroundColor: 'rgba(139, 92, 246, 0.15)' }} />
        <div className="absolute top-0 left-0 w-80 h-80 rounded-full blur-3xl -z-10" style={{ backgroundColor: 'rgba(37, 99, 235, 0.15)' }} />

        <div className="max-w-6xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Designed to Handle Massive Festive Demands
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                Whether you process 10 orders a day or 10,000 during Big Billion Days or Meesho Maha-Discount Sales, LabelPrime guarantees uninterrupted workflow. We remove the bottleneck from your dispatch pipeline, ensuring you meet strict marketplace SLA deadlines without sweat.
              </p>

              <div className="space-y-3.5">
                {[
                  "100% Client-Side Processing: Supreme privacy & zero upload latency.",
                  "Intelligent Algorithms: Built-in sorting logic based on SKUs & Delivery Courier companies.",
                  "Error Reduction: Instantly filters out duplicate and faulty pages to avoid double packaging."
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      <Check size={12} />
                    </div>
                    <span className="text-slate-300 text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-800">
                <Shield className="text-primary mb-3" size={32} />
                <h3 className="text-white font-bold mb-1">Unmatched Security</h3>
                <p className="text-slate-400 text-xs font-medium">Because processing happens in-browser, your data is never intercepted.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-800">
                <Percent className="text-accent mb-3" size={32} />
                <h3 className="text-white font-bold mb-1">99.9% Success Rate</h3>
                <p className="text-slate-400 text-xs font-medium">Pixel perfect crop coordinates matching standard thermal printers.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-800">
                <Headphones className="text-secondary mb-3" size={32} />
                <h3 className="text-white font-bold mb-1">24x7 Seller Support</h3>
                <p className="text-slate-400 text-xs font-medium">Get prompt help via WhatsApp or Email anytime you face an issue.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-800">
                <Zap className="text-amber-400 mb-3" size={32} />
                <h3 className="text-white font-bold mb-1">Lightning Speeds</h3>
                <p className="text-slate-400 text-xs font-medium">Powered by Next.js and WASM modules to finish tasks in milliseconds.</p>
              </div>
            </div>
          </div>

          <hr className="border-slate-800" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-1.5">
                <h3 className="text-3xl sm:text-5xl font-extrabold" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundImage: 'linear-gradient(to right, #2563eb, #d946ef)' }}>
                  {stat.val}
                </h3>
                <p className="text-sm font-bold text-slate-100">{stat.label}</p>
                <p className="text-xs text-slate-400 font-medium">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-4xl mx-auto space-y-10 py-12">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-600">Everything you need to know about our eCommerce automation tools.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <FAQItem
              key={idx}
              question={faq.q}
              answer={faq.a}
            />
          ))}
        </div>
      </section>
    </>
  );
}
