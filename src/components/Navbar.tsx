"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, KeyRound, ArrowRight, User, LogOut } from "lucide-react";
import Image from "next/image";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Meesho", href: "/meesho" },
  { name: "Flipkart", href: "/flipkart" },
  { name: "Amazon", href: "/amazon" },
  // { name: "Plans", href: "/plans" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Download", href: "/download" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!user || !!localStorage.getItem("techkey_token"));
  }, [user]);
  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative w-9 h-9 group-hover:scale-105 transition-transform duration-200 shrink-0">
                <Image
                  src="/logo.png"
                  alt="labelprime Logo"
                  fill
                  sizes="36px"
                  className="object-contain rounded-xl"
                  priority
                />
              </div>
              <span className="font-extrabold text-xl tracking-tight" style={{ background: 'linear-gradient(to right, #2563eb, #8b5cf6, #d946ef)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                labelprime
              </span>
            </Link>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-2 xl:gap-6">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative px-1.5 xl:px-3 py-2 text-[13px] xl:text-sm font-medium transition-colors hover:text-primary text-slate-600 whitespace-nowrap"
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeTab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary to-secondary rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center shrink-0 gap-3">
            {!isLoggedIn ? (
              <>
                <Link href="/login">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 text-slate-700 bg-slate-100 hover:bg-slate-200 px-3.5 xl:px-5 py-2 xl:py-2.5 rounded-xl text-[13px] xl:text-sm font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap"
                  >
                    Login
                  </motion.button>
                </Link>
                <Link href="/register">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 text-white px-3.5 xl:px-5 py-2 xl:py-2.5 rounded-xl text-[13px] xl:text-sm font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap"
                    style={{ background: 'linear-gradient(to right, #2563eb, #8b5cf6)', boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.25)' }}
                  >
                    Try Now
                    <ArrowRight size={14} />
                  </motion.button>
                </Link>
              </>
            ) : (
              <div className="hidden md:flex items-center gap-4">
                <Link
                  href="/profile"
                  className="flex items-center gap-3 bg-slate-50 border border-slate-200 pl-2 pr-4 py-1.5 rounded-full hover:bg-slate-100 hover:border-slate-300 transition-all group"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow-sm group-hover:shadow-md transition-shadow">
                    <User size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-800 leading-none">{user?.seller_name || user?.mobile || "My Profile"}</span>
                    {/* <span className="text-[10px] font-semibold text-primary/80 uppercase tracking-wide mt-0.5">{user?.plan || 'Free'} Plan</span> */}
                  </div>
                </Link>
                <button
                  onClick={logout}
                  className="flex items-center gap-2 text-slate-500 hover:text-red-500 font-semibold text-sm transition-colors"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-slate-600 hover:bg-slate-100 focus:outline-none transition-colors"
              aria-expanded={isOpen}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 top-16 bg-slate-900/20 backdrop-blur-sm z-40 lg:hidden"
            />
            {/* Menu Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-16 bottom-0 w-80 max-w-full bg-white shadow-2xl z-50 lg:hidden border-l border-slate-100 flex flex-col p-6"
            >
              <div className="flex flex-col gap-4 flex-1">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold transition-all ${isActive
                        ? "bg-slate-50 text-primary border-l-4 border-primary"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                    >
                      {item.name}
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                    </Link>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-slate-100">
                {!isLoggedIn ? (
                  <div className="space-y-3">
                    <Link href="/login" onClick={() => setIsOpen(false)}>
                      <button className="w-full flex items-center justify-center bg-slate-100 text-slate-700 py-3.5 rounded-2xl text-base font-bold hover:bg-slate-200 transition-all mb-3">
                        Login
                      </button>
                    </Link>
                    <Link href="/register" onClick={() => setIsOpen(false)}>
                      <button className="w-full flex items-center justify-center text-white py-3.5 rounded-2xl text-base font-bold transition-all" style={{ background: 'linear-gradient(to right, #2563eb, #8b5cf6)' }}>
                        Try Now
                      </button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Link href="/profile" onClick={() => setIsOpen(false)} className="block bg-slate-50 p-4 rounded-xl border border-slate-100 text-center hover:bg-slate-100 transition-colors">
                      <p className="font-bold text-slate-800">{user?.seller_name || "My Profile"}</p>
                      {/* <p className="text-xs text-slate-500">Plan: {user?.plan || "Free"}</p> */}
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}
                      className="w-full flex items-center justify-center gap-2 bg-rose-50 text-rose-600 py-3.5 rounded-2xl text-base font-bold hover:bg-rose-100 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
