"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { platforms } from "@/config/platforms";
import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";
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
    <PageWithAdsLayout>
      <div className="space-y-24 sm:space-y-32">
      
      {/* 1. PLATFORM LAUNCHER */}
      <section style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <motion.h1
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              fontSize: 'clamp(1.6rem, 4vw, 2.6rem)',
              fontWeight: 800,
              color: '#0f172a',
              lineHeight: 1.2,
              marginBottom: '0.6rem',
            }}
          >
            Choose Your Marketplace
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ color: '#64748b', fontSize: '1rem', fontWeight: 500 }}
          >
            Click a platform to start processing your labels instantly.
          </motion.p>
        </div>

        {/* Platform Cards Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            justifyContent: 'center',
            maxWidth: '680px',
            margin: '0 auto',
          }}
        >
          {/* Meesho */}
          <Link href="/meesho" style={{ textDecoration: 'none' }}>
            <motion.div
              whileHover={{ scale: 1.04, boxShadow: '0 8px 32px rgba(236,72,153,0.18)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                background: '#fff',
                border: '1.5px solid #fce7f3',
                borderRadius: '1rem',
                padding: '1rem 1.5rem',
                cursor: 'pointer',
                minWidth: '200px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                transition: 'box-shadow 0.2s',
              }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 10, overflow: 'hidden', background: '#fdf2f8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Image src="/Meesho_Logo_Full.png" alt="Meesho" width={36} height={36} style={{ objectFit: 'contain' }} />
              </div>
              <span style={{ fontWeight: 700, fontSize: '1rem', color: '#1e293b', whiteSpace: 'nowrap' }}>
                Meesho Label Crop
              </span>
            </motion.div>
          </Link>

          {/* Flipkart */}
          <Link href="/flipkart" style={{ textDecoration: 'none' }}>
            <motion.div
              whileHover={{ scale: 1.04, boxShadow: '0 8px 32px rgba(59,130,246,0.18)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                background: '#fff',
                border: '1.5px solid #dbeafe',
                borderRadius: '1rem',
                padding: '1rem 1.5rem',
                cursor: 'pointer',
                minWidth: '200px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                transition: 'box-shadow 0.2s',
              }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 10, overflow: 'hidden', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Image src="/flipkart.png" alt="Flipkart" width={36} height={36} style={{ objectFit: 'contain' }} />
              </div>
              <span style={{ fontWeight: 700, fontSize: '1rem', color: '#1e293b', whiteSpace: 'nowrap' }}>
                Flipkart Label Crop
              </span>
            </motion.div>
          </Link>

          {/* Amazon */}
          <Link href="/amazon" style={{ textDecoration: 'none' }}>
            <motion.div
              whileHover={{ scale: 1.04, boxShadow: '0 8px 32px rgba(245,158,11,0.18)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                background: '#fff',
                border: '1.5px solid #fef3c7',
                borderRadius: '1rem',
                padding: '1rem 1.5rem',
                cursor: 'pointer',
                minWidth: '200px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                transition: 'box-shadow 0.2s',
              }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 10, overflow: 'hidden', background: '#fffbeb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Image src="/amazon.png" alt="Amazon" width={36} height={36} style={{ objectFit: 'contain' }} />
              </div>
              <span style={{ fontWeight: 700, fontSize: '1rem', color: '#1e293b', whiteSpace: 'nowrap' }}>
                Amazon Label Crop
              </span>
            </motion.div>
          </Link>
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
          {platforms.map((card, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className={`bg-white p-8 rounded-[2rem] border border-slate-200/80 shadow-md flex flex-col justify-between ${card.colors.border}`}
            >
              <div className="space-y-6">
                
                {/* Logo and Name */}
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="relative w-full h-24 flex items-center justify-center select-none">
                    <div className="relative w-32 h-20">
                      <Image
                        src={card.logoSrc}
                        alt={card.name}
                        fill
                        sizes="128px"
                        className="object-contain"
                        priority
                      />
                    </div>
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-800 tracking-tight">
                    {card.name}
                  </h3>
                </div>

                {/* Features List */}
                <ul className="space-y-2.5 text-xs font-semibold text-slate-600 pl-2">
                  {card.homeBullets.map((bullet, bIdx) => (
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
                    toast.success(`✅ Client download started for ${card.name}!`);
                    toast.info("ℹ Starting client package installer download...");
                    window.open(card.downloadUrl || "YOUR_SERVER_URL_HERE", "_blank");
                  }}
                  disabled={card.name !== "Meesho"}
                  className={`transition-colors ${
                    card.name !== "Meesho"
                      ? "opacity-50 cursor-not-allowed text-primary/50"
                      : "text-primary hover:text-secondary cursor-pointer"
                  }`}
                >
                  Download Now
                </button>
                <span className="text-slate-300 font-normal">|</span>
                {card.isReadMoreActive ? (
                  <Link 
                    href={card.route} 
                    className="text-primary hover:text-secondary transition-colors"
                  >
                    Read More
                  </Link>
                ) : (
                  <button
                    onClick={() => {
                        toast.warning(`🚧 ${card.name} integration tool is coming soon!`);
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
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full blur-3xl -z-10" style={{ backgroundColor: 'rgba(139, 92, 246, 0.15)' }} />
        <div className="absolute top-0 left-0 w-80 h-80 rounded-full blur-3xl -z-10" style={{ backgroundColor: 'rgba(37, 99, 235, 0.15)' }} />

        <div className="max-w-6xl mx-auto space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Designed to Handle Massive Festive Demands
              </h2>
              <p className="text-slate-400 text-base leading-relaxed">
                Whether you process 10 orders a day or 10,000 during Big Billion Days or Meesho Maha-Discount Sales, labelprime guarantees uninterrupted workflow directly in your web browser.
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
                <h3 className="text-3xl sm:text-5xl font-extrabold" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundImage: 'linear-gradient(to right, #2563eb, #d946ef)' }}>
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
    </PageWithAdsLayout>
  );
}
