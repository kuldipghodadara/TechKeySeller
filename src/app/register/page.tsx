"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ApiClient } from "@/services/apiClient";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { Loader2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const router = useRouter();
  
  const [mobile, setMobile] = useState("");
  const [sellerName, setSellerName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobile || !sellerName || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    
    if (mobile.length !== 10) {
      toast.error("Mobile number must be exactly 10 digits");
      return;
    }

    setLoading(true);
    try {
      const res = await ApiClient.post("/api/register", {
        mobile,
        seller_name: sellerName,
        password,
        machineId: ApiClient.getMachineId(),
        hardwareFingerprint: ApiClient.getHardwareFingerprint(),
        platform: "userweb",
        source: "web"
      });

      if (res.status === 200 && res.data.success) {
        toast.success(res.data.message || "Account created successfully! Please login.");
        router.push("/login");
      } else {
        toast.error(res.data.message || "Registration failed");
      }
    } catch (err: any) {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex flex-col justify-center items-center px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border border-slate-100"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-900">Start Free Trial</h2>
          <p className="text-slate-500 mt-2">Join 500+ sellers automating their operations</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Seller / Store Name</label>
            <input
              type="text"
              value={sellerName}
              onChange={(e) => setSellerName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all bg-slate-50 focus:bg-white"
              placeholder="e.g. Trendy Fashions"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Mobile Number</label>
            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all bg-slate-50 focus:bg-white"
              placeholder="10 digit mobile number"
              required
              maxLength={10}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Create Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all bg-slate-50 focus:bg-white"
              placeholder="Minimum 6 characters"
              required
              minLength={6}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-secondary text-white py-4 rounded-xl font-bold shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : "Create Account"}
            {!loading && <ArrowRight size={20} />}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-slate-500 font-medium">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:text-secondary font-bold transition-colors">
            Sign In
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
