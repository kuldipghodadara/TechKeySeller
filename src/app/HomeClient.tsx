"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Zap, Crop, Download, ArrowUpDown, Truck, 
  FileSpreadsheet, Layers, Activity, Users, 
  Percent, Headphones, Check, ArrowRight
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Bulk Order Processing",
    desc: "Process thousands of marketplace orders in a single click. Zero limits.",
    color: "from-blue-500 to-indigo-500"
  },
  {
    icon: Crop,
    title: "PDF Crop",
    desc: "Automatically crop labels to standard 4x4 thermal dimensions cleanly.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Download,
    title: "Instant Download",
    desc: "Get your processed files immediately after processing finishes in browser.",
    color: "from-emerald-500 to-teal-500"
  },
  {
    icon: ArrowUpDown,
    title: "SKU Sorting",
    desc: "Sort orders by SKU automatically to streamline your pick & pack process.",
    color: "from-amber-500 to-orange-500"
  },
  {
    icon: Truck,
    title: "Courier Sorting",
    desc: "Organize labels according to courier partners to speed up dispatch.",
    color: "from-blue-600 to-cyan-500"
  },
  {
    icon: FileSpreadsheet,
    title: "Excel Reports",
    desc: "Export summary and audit reports easily to CSV or Excel formats.",
    color: "from-pink-500 to-rose-500"
  },
  {
    icon: Layers,
    title: "Stock Management",
    desc: "Sync stock and handle inventory details side by side.",
    color: "from-indigo-500 to-violet-500"
  },
  {
    icon: Activity,
    title: "Fast Processing",
    desc: "Optimized client-side rendering engine running on pure WASM speed.",
    color: "from-emerald-400 to-green-600"
  }
];

const stats = [
  { val: "10K+", label: "Orders Processed", desc: "Every single day" },
  { val: "500+", label: "Active Sellers", desc: "Trusted by businesses" },
  { val: "99.9%", label: "Success Rate", desc: "Accurate label cropping" },
  { val: "24x7", label: "Dedicated Support", desc: "Always here for you" }
];

const previewPlans = [
  {
    name: "Starter Trial",
    price: "₹0",
    period: "7 Days",
    badge: "Free",
    features: ["Crop Meesho labels", "Crop Flipkart labels", "Standard processing", "Email support"]
  },
  {
    name: "Gold Plan",
    price: "₹2141.25",
    period: "2 Months",
    badge: "Best Seller",
    features: ["Crop Meesho & Flipkart", "Courier sorting logic", "SKU sorting capability", "Advanced reports", "Priority WhatsApp support"]
  }
];

// Animation containers
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" as const } }
};

export default function HomePage() {
  return (
    <div className="space-y-24 sm:space-y-32">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-4 sm:pt-12 pb-8 flex flex-col lg:flex-row items-center justify-between gap-12 overflow-hidden">
        
        {/* Abstract Background Blurs */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10" />
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" />

        {/* Hero Left Content */}
        <div className="flex-1 text-left space-y-6 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary"
          >
            <Zap size={14} className="animate-pulse" />
            <span>Introducing v2.0 Dashboard</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]"
          >
            Automate Your <br />
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Marketplace Operations
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-600 font-medium leading-relaxed"
          >
            Process, Crop, Download & Manage thousands of marketplace shipping labels and orders in seconds. Increase packaging speed by 400%.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <Link href="/plans">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-2xl shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 flex items-center gap-2 cursor-pointer text-base"
              >
                Start Free Trial
                <ArrowRight size={18} />
              </motion.button>
            </Link>
            <Link href="/plans">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-50 transition duration-300 cursor-pointer text-base"
              >
                View Plans
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Hero Right Visual: Animated Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 w-full max-w-lg lg:max-w-xl relative"
        >
          {/* Outer glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-2xl -z-10" />

          {/* Decorative floating badges */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -top-4 -left-4 glass p-4 rounded-2xl shadow-lg border border-slate-200/50 flex items-center gap-3 z-10"
          >
            <div className="w-10 h-10 rounded-xl bg-green-500/10 text-green-500 flex items-center justify-center font-bold">
              <Check size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Meesho Processing</p>
              <p className="text-sm font-bold text-slate-800">✅ 4x4 Cropped</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 4, delay: 1.5, ease: "easeInOut" }}
            className="absolute -bottom-6 -right-4 glass p-4 rounded-2xl shadow-lg border border-slate-200/50 flex items-center gap-3 z-10"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold">
              <Zap size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Flipkart Dispatch</p>
              <p className="text-sm font-bold text-slate-800">⚡ Instant Sort</p>
            </div>
          </motion.div>

          {/* Core Mockup Frame */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-3 overflow-hidden">
            <div className="flex items-center gap-1.5 px-3 py-2 border-b border-slate-800/80">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs text-slate-500 font-mono ml-4 select-none">techkeyseller.com/meesho</span>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl min-h-[300px] flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                <span className="text-sm font-bold text-slate-200">Processing Console</span>
                <span className="text-xs text-green-400 font-mono px-2 py-0.5 rounded-full bg-green-500/10">Active</span>
              </div>

              {/* Console log outputs */}
              <div className="font-mono text-xs text-slate-400 space-y-2.5 my-4 flex-1">
                <p className="text-slate-600">&gt; Initializing local WebAssembly PDF cropper...</p>
                <p className="text-slate-200">&gt; File drop detected: <span className="text-indigo-400">meesho_labels_batch_12.pdf</span></p>
                <p className="text-green-400">&gt; Cropping box coordinates updated to 600.36 x 600.36</p>
                <p className="text-slate-400">&gt; Processing page [5/5] ... Success</p>
                <p className="text-emerald-400 font-bold">&gt; Ready for download (100% Client-Side Safeguarded)</p>
              </div>

              {/* Progress Bar Mock */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-400">
                  <span>Batch Cropping Completed</span>
                  <span>100%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3 }}
                    className="h-full bg-gradient-to-r from-primary to-secondary"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </section>

      {/* 2. FEATURES GRID (Marketplace Cards as shown in the first image) */}
      <section className="space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
            Save Time Profitably. Spend <br />Time Productively!
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-medium">
            Choose your marketplace platform and begin processing, cropping, and managing your labels in seconds.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {[
            {
              name: "Flipkart",
              color: "border-t-4 border-t-blue-500",
              logo: (
                <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-extrabold text-2xl shadow-sm border border-blue-100 select-none">
                  F
                </div>
              ),
              route: "/flipkart",
              available: true,
              bullets: [
                { text: "7 Days Free trial.", type: "trial" },
                { text: "Bulk Order Process.", type: "process" },
                { text: "Process IMEI Orders.", type: "imei" },
                { text: "SKU Wise labels.", type: "sku" },
                { text: "Courier Company Wise.", type: "courier" },
                { text: "Bulk Inward Quality.", type: "inward" },
                { text: "Bulk Lost Quality.", type: "lost" },
                { text: "Courier Company Wise.", type: "courier" },
                { text: "100% data privacy.", type: "privacy" },
                { text: "Multi PC Support.", type: "support" }
              ]
            },
            {
              name: "Amazon Flex",
              color: "border-t-4 border-t-amber-500",
              logo: (
                <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center font-extrabold text-xl shadow-sm border border-amber-100 select-none">
                  amazon
                </div>
              ),
              route: "/amazon",
              available: true,
              bullets: [
                { text: "7 Days Free trial.", type: "trial" },
                { text: "Bulk Order Process.", type: "process" },
                { text: "MSKU On labels.", type: "msku" },
                { text: "Order ID On labels.", type: "orderid" },
                { text: "Product Full Name On labels.", type: "fullname" },
                { text: "SKU Wise labels.", type: "sku" },
                { text: "Separate Gift labels.", type: "gift" },
                { text: "Custom Box Setting.", type: "box" },
                { text: "100% data privacy.", type: "privacy" },
                { text: "Multi PC Support.", type: "support" }
              ]
            },
            {
              name: "Myntra",
              color: "border-t-4 border-t-pink-500",
              logo: (
                <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-black text-2xl shadow-sm border border-rose-100 select-none">
                  M
                </div>
              ),
              route: "#",
              available: false,
              bullets: [
                { text: "7 Days Free trial.", type: "trial" },
                { text: "Bulk Order Process.", type: "process" },
                { text: "SKU On labels.", type: "sku" },
                { text: "Split Multi Order.", type: "split" },
                { text: "Process Selected Orders Only.", type: "selected" },
                { text: "SKU Wise labels.", type: "sku" },
                { text: "Get Summary File(.CSV).", type: "csv" },
                { text: "Custom Box Setting.", type: "box" },
                { text: "100% data privacy.", type: "privacy" },
                { text: "Multi PC Support.", type: "support" }
              ]
            },
            {
              name: "Meesho",
              color: "border-t-4 border-t-pink-600",
              logo: (
                <div className="w-16 h-16 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center font-black text-lg shadow-sm border border-pink-100 select-none">
                  meesho
                </div>
              ),
              route: "/meesho",
              available: true,
              bullets: [
                { text: "7 Days Free trial.", type: "trial" },
                { text: "Remove Blank Page From PDF.", type: "blank" },
                { text: "SKU Wise labels.", type: "sku" },
                { text: "Multi File Process.", type: "multifile" },
                { text: "Courier Company Wise.", type: "courier" },
                { text: "Add Bookmark On Pdf.", type: "bookmark" },
                { text: "Get Order & AWS File(.CSV).", type: "aws" },
                { text: "Get Summary File(.CSV).", type: "csv" },
                { text: "100% data privacy.", type: "privacy" },
                { text: "Single PC Support.", type: "support" }
              ]
            }
          ].map((card, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className={`bg-white p-8 rounded-[2rem] border border-slate-200/80 shadow-md flex flex-col justify-between ${card.color}`}
            >
              <div className="space-y-6">
                
                {/* Logo and Name */}
                <div className="flex flex-col items-center text-center space-y-4">
                  {card.logo}
                  <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">
                    {card.name}
                  </h3>
                </div>

                {/* Features List */}
                <ul className="space-y-2.5 text-xs font-semibold text-slate-600 pl-2">
                  {card.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-center gap-2">
                      <span className="text-slate-400 shrink-0 select-none font-sans">•</span>
                      <span>{bullet.text}</span>
                    </li>
                  ))}
                </ul>

              </div>

              {/* Action Links */}
              <div className="mt-8 border-t border-slate-100 pt-4 flex items-center justify-center gap-3 text-xs font-bold">
                <button
                  onClick={() => {
                    import("sonner").then(({ toast }) => {
                      toast.success(`✅ Client download started for ${card.name}!`);
                      toast.info("ℹ Starting client package installer download...");
                    });
                  }}
                  className="text-primary hover:text-secondary transition-colors cursor-pointer"
                >
                  Download Now
                </button>
                <span className="text-slate-300 font-normal">|</span>
                {card.available ? (
                  <Link 
                    href={card.route} 
                    className="text-primary hover:text-secondary transition-colors"
                  >
                    Read More
                  </Link>
                ) : (
                  <button
                    onClick={() => {
                      import("sonner").then(({ toast }) => {
                        toast.warning(`🚧 ${card.name} integration tool is coming soon!`);
                      });
                    }}
                    className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                  >
                    Read More
                  </button>
                )}
              </div>

            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3. STATS / WHY CHOOSE US */}
      <section className="bg-slate-900 rounded-[2.5rem] py-16 px-6 sm:px-12 relative overflow-hidden">
        {/* Background glow decoration */}
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary/15 rounded-full blur-3xl -z-10" />
        <div className="absolute top-0 left-0 w-80 h-80 bg-primary/15 rounded-full blur-3xl -z-10" />

        <div className="max-w-6xl mx-auto space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Designed to Handle Massive Festive Demands
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                Whether you process 10 orders a day or 10,000 during Big Billion Days or Meesho Maha-Discount Sales, TechKeySeller guarantees uninterrupted workflow directly in your web browser.
              </p>
              
              {/* Feature bullet list */}
              <div className="space-y-3.5">
                {[
                  "100% Client-Side PDF cropping: Your documents never hit external servers",
                  "Built-in sorting logic based on SKUs & Delivery Courier companies",
                  "Instantly filters out duplicate and faulty pages to avoid double packaging"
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

            {/* Why Choose Us Icons list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-800">
                <Users className="text-primary mb-3" size={32} />
                <h4 className="text-white font-bold mb-1">User Friendly</h4>
                <p className="text-slate-400 text-xs font-medium">Simple drag & drop interface for sellers of all skill levels.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-800">
                <Percent className="text-accent mb-3" size={32} />
                <h4 className="text-white font-bold mb-1">99.9% Success Rate</h4>
                <p className="text-slate-400 text-xs font-medium">Pixel perfect crop coordinates matching standard printers.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-800">
                <Headphones className="text-secondary mb-3" size={32} />
                <h4 className="text-white font-bold mb-1">24x7 Support</h4>
                <p className="text-slate-400 text-xs font-medium">Get prompt help via WhatsApp/Email anytime you get stuck.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-800">
                <Zap className="text-amber-400 mb-3" size={32} />
                <h4 className="text-white font-bold mb-1">Instant Speeds</h4>
                <p className="text-slate-400 text-xs font-medium">Powered by Next.js client modules to finish tasks in milliseconds.</p>
              </div>
            </div>
          </div>

          <hr className="border-slate-800" />

          {/* Number stats counters */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center space-y-1.5">
                <h3 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  {stat.val}
                </h3>
                <p className="text-sm font-bold text-slate-100">{stat.label}</p>
                <p className="text-xs text-slate-500 font-medium">{stat.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>



      {/* Floating help / Scroll to top features are handled globally by layout wrappers or dedicated float buttons */}
    </div>
  );
}
