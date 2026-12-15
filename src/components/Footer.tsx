import Link from "next/link";
import Image from "next/image";
import { KeyRound, Mail, MapPin, Phone, ShieldCheck, Lock, EyeOff } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">

          {/* Brand Info */}
          <div className="flex flex-col gap-4 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative w-8 h-8 rounded-lg overflow-hidden shrink-0">
                <Image
                  src="/logo.png"
                  alt="labelprime Logo"
                  fill
                  sizes="32px"
                  className="object-contain"
                />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white">
                labelprime
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Automate your marketplace operations. Crop, process, and sort your e-commerce orders instantly to optimize packaging and logistics. Trusted by thousands of Indian sellers.
            </p>
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 text-[10px] font-bold text-slate-300 border border-slate-700">
                <ShieldCheck size={12} className="text-emerald-400" /> Secure Processing
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 text-[10px] font-bold text-slate-300 border border-slate-700">
                <Lock size={12} className="text-emerald-400" /> SSL Protected
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 text-[10px] font-bold text-slate-300 border border-slate-700">
                <EyeOff size={12} className="text-blue-400" /> Privacy First
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h2>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              {/* <li><Link href="/plans" className="hover:text-white transition-colors">Subscription Plans</Link></li> */}
              <li><Link href="/blog" className="hover:text-white transition-colors">Seller Blog</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h2 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Products & Tools</h2>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link href="/meesho" className="hover:text-white transition-colors">Meesho Crop Tool</Link></li>
              <li><Link href="/flipkart" className="hover:text-white transition-colors">Flipkart Crop Tool</Link></li>
              <li><Link href="/amazon" className="hover:text-white transition-colors">Amazon Crop Tool</Link></li>
              <li><Link href="/suppliers-pilot" className="hover:text-white transition-colors">Supplier&apos;s Pilot App</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Contact Info</h2>
            <ul className="flex flex-col gap-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-primary" />
                <a href="mailto:labelprime1@gmail.com" className="hover:text-white transition-colors">labelprime1@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-primary" />
                <a href="tel:+919265338711" className="hover:text-white transition-colors">+91 6356553524</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                <span>Gujarat, India</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            &copy; {currentYear} labelprime. All rights reserved. Built for modern marketplace sellers.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400 justify-center md:justify-end">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            <Link href="/refunds" className="hover:text-slate-300 transition-colors">Refund Policy</Link>
            <Link href="/sitemap.xml" className="hover:text-slate-300 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
