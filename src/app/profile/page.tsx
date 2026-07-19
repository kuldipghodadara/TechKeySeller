"use client";

import React, { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { User, Mail, Phone, Calendar, Crown, Clock, ArrowRight, LogOut, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const { user, logout, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) return null;

  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 md:p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <User size={200} />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-gradient-to-tr from-primary to-secondary rounded-full flex items-center justify-center text-4xl font-bold shadow-lg shadow-primary/20">
              {user.seller_name ? user.seller_name.charAt(0).toUpperCase() : user.mobile.charAt(0)}
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl font-extrabold">{user.seller_name || "TechKey Seller"}</h1>
              {/* <p className="text-slate-300 font-medium mt-1">ID: {user.uid}</p> */}
              {/* 
              <div className="mt-4 inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
                <Crown size={16} className={user.plan === 'Trial' ? 'text-slate-300' : 'text-amber-400'} />
                <span className="font-bold text-sm tracking-wide uppercase">{user.plan || "Free"} Plan</span>
              </div> */}
            </div>
          </div>
        </div>

        {/* Details Grid */}
        {/* Personal Information */}
        <div className="p-8 md:p-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-slate-900">
                Personal Information
              </h2>
              <p className="text-slate-500 mt-2">
                Manage your account information.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Mobile */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-primary">
                    <Phone size={22} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500 font-medium">
                      Mobile Number
                    </p>
                    <p className="text-lg font-bold text-slate-900">
                      +91 {user.mobile}
                    </p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-violet-50 flex items-center justify-center text-violet-600">
                    <Mail size={22} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500 font-medium">
                      Email Address
                    </p>
                    <p className="text-lg font-bold text-slate-900 break-all">
                      {user.email || "Not Provided"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Account Status */}
              <div className="md:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 size={22} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500 font-medium">
                      Account Status
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                      <span className="text-lg font-bold text-emerald-600">
                        Active
                      </span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-8 md:p-12 border-t border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-50/50">
          <button
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="px-6 py-3 flex items-center gap-2 text-slate-500 font-bold hover:bg-slate-200 rounded-xl transition-colors w-full sm:w-auto justify-center"
          >
            <LogOut size={18} />
            Logout from Device
          </button>

          {/*           <button
            onClick={() => router.push("/plans")}
            className="px-8 py-3.5 flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl font-bold shadow-lg shadow-orange-500/20 hover:shadow-xl hover:shadow-orange-500/30 transition-all hover:-translate-y-0.5 active:translate-y-0 w-full sm:w-auto justify-center"
          >
            <Crown size={18} />
            Upgrade Plan
            <ArrowRight size={18} className="ml-1" />
          </button> */}
        </div>
      </motion.div>
    </div>
  );
}
