"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ApiClient } from "@/services/apiClient";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { Loader2, ArrowRight, Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";

export default function RegisterClient() {
  const router = useRouter();
  const { login } = useAuth();

  const [mobile, setMobile] = useState("");
  const [sellerName, setSellerName] = useState("");
  const [email, setEmail] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobile || !sellerName || !password || !confirmPassword) {
      toast.error("Please fill in all fields");
      return;
    }

    if (mobile.length !== 10) {
      toast.error("Mobile number must be exactly 10 digits");
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const machineId = ApiClient.getMachineId();
      const hardwareFingerprint = ApiClient.getHardwareFingerprint();

      const res = await ApiClient.post("/api/register", {
        mobile,
        seller_name: sellerName,
        email: email || undefined,
        gst_number: gstNumber || undefined,
        password,
        machineId,
        hardwareFingerprint,
        platform: "userweb",
        source: "web"
      });

      if (res.status === 200 && res.data.success) {
        if (res.data.token) {
          // Register endpoint already issued a session token.
          toast.success(res.data.message || "Account created successfully!");
          login({ token: res.data.token });
          router.push("/");
          return;
        }

        // The register endpoint doesn't return a token today. Immediately
        // sign the user in with the credentials they just submitted, using
        // the existing login endpoint, so they never see the login screen.
        const loginRes = await ApiClient.post("/api/login", {
          mobile,
          password,
          machineId,
          hardwareFingerprint,
          user: "web",
          source: "web"
        });

        if (loginRes.status === 200 && loginRes.data.success && loginRes.data.token) {
          toast.success(res.data.message || "Account created successfully!");
          login({ token: loginRes.data.token });
          router.push("/");
        } else {
          // Fallback: account exists but auto-login failed for some reason
          // (e.g. requires verification). Don't strand the user silently.
          toast.success(res.data.message || "Account created successfully! Please login.");
          router.push("/login");
        }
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
          <div className="relative">
            <input
              type="text"
              id="sellerName"
              value={sellerName}
              onChange={(e) => setSellerName(e.target.value)}
              className="block w-full px-4 pb-2.5 pt-4 text-sm text-slate-900 bg-white rounded-xl border border-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-primary peer transition-all"
              placeholder=" "
              required
            />
            <label 
              htmlFor="sellerName"
              className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3 cursor-text"
            >
              Seller / Store Name
            </label>
          </div>

          <div className="relative">
            <input
              type="tel"
              id="mobile"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="block w-full px-4 pb-2.5 pt-4 text-sm text-slate-900 bg-white rounded-xl border border-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-primary peer transition-all"
              placeholder=" "
              required
              maxLength={10}
            />
            <label 
              htmlFor="mobile"
              className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3 cursor-text"
            >
              Mobile Number
            </label>
          </div>

          <div className="relative">
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="block w-full px-4 pb-2.5 pt-4 text-sm text-slate-900 bg-white rounded-xl border border-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-primary peer transition-all"
              placeholder=" "
            />
            <label 
              htmlFor="email"
              className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3 cursor-text"
            >
              Email <span className="text-slate-400 font-normal">(optional)</span>
            </label>
          </div>

          <div className="relative">
            <input
              type="text"
              id="gstNumber"
              value={gstNumber}
              onChange={(e) => setGstNumber(e.target.value.toUpperCase())}
              className="block w-full px-4 pb-2.5 pt-4 text-sm text-slate-900 bg-white rounded-xl border border-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-primary peer transition-all uppercase"
              placeholder=" "
              maxLength={15}
            />
            <label 
              htmlFor="gstNumber"
              className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3 cursor-text"
            >
              GST Number <span className="text-slate-400 font-normal">(optional)</span>
            </label>
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="block w-full px-4 pb-2.5 pt-4 pr-12 text-sm text-slate-900 bg-white rounded-xl border border-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-primary peer transition-all"
              placeholder=" "
              required
              minLength={6}
            />
            <label 
              htmlFor="password"
              className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3 cursor-text"
            >
              Create Password
            </label>
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors z-20"
              aria-label={showPassword ? "Hide password" : "Show password"}
              tabIndex={-1}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="block w-full px-4 pb-2.5 pt-4 pr-12 text-sm text-slate-900 bg-white rounded-xl border border-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-primary peer transition-all"
              placeholder=" "
              required
              minLength={6}
            />
            <label 
              htmlFor="confirmPassword"
              className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3 cursor-text"
            >
              Confirm Password
            </label>
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors z-20"
              aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              tabIndex={-1}
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 text-white py-4 rounded-xl font-bold shadow-lg transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            style={{ background: 'linear-gradient(to right, #2563eb, #8b5cf6)', boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.25)' }}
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
