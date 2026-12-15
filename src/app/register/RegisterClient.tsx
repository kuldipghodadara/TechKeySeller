"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ApiClient } from "@/services/apiClient";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { Loader2, ArrowRight, Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";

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
  
  const [googleIdToken, setGoogleIdToken] = useState("");
  const [isGoogleFlow, setIsGoogleFlow] = useState(false);

  const handleGoogleSignUp = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();
      
      // Try to log the user in FIRST. If they are already fully registered,
      // we bypass the registration form and take them straight to the app.
      const machineId = ApiClient.getMachineId();
      const hardwareFingerprint = ApiClient.getHardwareFingerprint();

      const loginRes = await ApiClient.post("/api/google-login", {
        idToken: token,
        machineId,
        hardwareFingerprint,
        user: "web",
        source: "web"
      });

      if (loginRes.status === 200 && loginRes.data.success) {
        toast.success("Welcome back! You were already registered.");
        login({ token: loginRes.data.token });
        router.push("/");
        return; // Stop here, don't show the register form
      }

      // If login failed (e.g., 404), it means they need to complete registration.
      // We show the rest of the form to collect their mobile and password.
      setGoogleIdToken(token);
      setIsGoogleFlow(true);
      
      if (result.user.displayName) {
        setSellerName(result.user.displayName);
      }
      if (result.user.email) {
        setEmail(result.user.email);
      }
      
      toast.success("Google account verified! Please complete the remaining details to secure your account.");
    } catch (err: any) {
      console.error("FIREBASE ERROR:", err);
      if (err.code !== 'auth/popup-closed-by-user') {
        toast.error(`Google sign up failed: ${err.message}`);
      }
    }
  };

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

      const endpoint = isGoogleFlow ? "/api/google-register" : "/api/register";
      
      const res = await ApiClient.post(endpoint, {
        idToken: isGoogleFlow ? googleIdToken : undefined,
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
        // After successful registration, explicitly log the user in to get a full session token.
        // We do this instead of relying on any token returned by the register endpoint,
        // which might have different scopes or cause logout on refresh.
        let loginRes;
        
        if (isGoogleFlow) {
          loginRes = await ApiClient.post("/api/google-login", {
            idToken: googleIdToken,
            machineId,
            hardwareFingerprint,
            user: "web",
            source: "web"
          });
        } else {
          loginRes = await ApiClient.post("/api/login", {
            mobile,
            password,
            machineId,
            hardwareFingerprint,
            user: "web",
            source: "web"
          });
        }

        if (loginRes.status === 200 && loginRes.data.success && loginRes.data.token) {
          toast.success(res.data.message || "Account created successfully!");
          login({ token: loginRes.data.token });
          router.push("/");
        } else {
          // Fallback: account exists but auto-login failed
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
          <h2 className="text-3xl font-extrabold text-slate-900">Free Start</h2>
          <p className="text-slate-500 mt-2">Join 500+ sellers automating their operations</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isGoogleFlow && (
            <>
              <button
                type="button"
                onClick={handleGoogleSignUp}
                className="w-full flex items-center justify-center gap-2 bg-white text-slate-700 py-3 rounded-xl font-semibold border border-slate-200 hover:bg-slate-50 transition-colors shadow-sm"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Sign up with Google
              </button>
            </>
          )}

          {isGoogleFlow && (
            <>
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
              readOnly
              className="block w-full px-4 pb-2.5 pt-4 text-sm text-slate-500 bg-slate-50 rounded-xl border border-slate-200 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-primary peer transition-all cursor-not-allowed"
              placeholder=" "
              required
            />
            <label 
              htmlFor="email"
              className="absolute text-sm text-slate-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-3 cursor-text"
            >
              Email (Verified via Google)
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
            </>
          )}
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
