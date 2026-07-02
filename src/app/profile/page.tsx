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
                <p className="text-slate-300 font-medium mt-1">ID: {user.uid}</p>
                
                <div className="mt-4 inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
                  <Crown size={16} className={user.plan === 'Trial' ? 'text-slate-300' : 'text-amber-400'} />
                  <span className="font-bold text-sm tracking-wide uppercase">{user.plan || "Free"} Plan</span>
                </div>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <User size={20} className="text-primary" />
                Personal Information
              </h3>
              
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-400">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Mobile Number</p>
                  <p className="font-bold text-slate-900">+91 {user.mobile}</p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-400">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Email Address</p>
                  <p className="font-bold text-slate-900">{user.email || "Not Provided"}</p>
                </div>
              </div>
              
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-emerald-500">
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Account Status</p>
                  <p className="font-bold text-slate-900">Active</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Crown size={20} className="text-amber-500" />
                Subscription Details
              </h3>
              
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex items-center gap-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl"></div>
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-amber-500 relative z-10">
                  <Crown size={18} />
                </div>
                <div className="relative z-10">
                  <p className="text-sm font-medium text-amber-700/70">Current Plan</p>
                  <p className="font-bold text-amber-900">{user.plan || "Free"} Member</p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-400">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Plan Expiry</p>
                  <p className="font-bold text-slate-900">{user.expiry_date ? new Date(user.expiry_date).toLocaleDateString('en-IN', { dateStyle: 'long'}) : "N/A"}</p>
                </div>
              </div>
              
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-slate-400">
                  <Calendar size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">Member Since</p>
                  <p className="font-bold text-slate-900">2026</p>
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
            
            <button 
              onClick={() => router.push("/plans")}
              className="px-8 py-3.5 flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl font-bold shadow-lg shadow-orange-500/20 hover:shadow-xl hover:shadow-orange-500/30 transition-all hover:-translate-y-0.5 active:translate-y-0 w-full sm:w-auto justify-center"
            >
              <Crown size={18} />
              Upgrade Plan
              <ArrowRight size={18} className="ml-1" />
            </button>
          </div>
        </motion.div>
    </div>
  );
}
