import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Crown, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose }) => {
  const router = useRouter();
  const { user } = useAuth();

  if (!isOpen) return null;

  const isExpired = user?.expiry_date ? new Date(user.expiry_date).getTime() < Date.now() : false;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm" style={{ backgroundColor: 'rgba(15, 23, 42, 0.5)' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white rounded-3xl shadow-2xl border border-slate-100 max-w-sm w-full overflow-hidden"
          >
            <div className="p-6 text-center">
              <div className="mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-lg" style={{ background: 'linear-gradient(to top right, #fbbf24, #f97316)', boxShadow: '0 10px 15px -3px rgba(249, 115, 22, 0.3)' }}>
                <Crown size={32} className="text-white" />
              </div>
              
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                {isExpired ? "Plan Expired" : "Upgrade Your Plan"}
              </h2>
              <p className="text-slate-500 mb-8">
                {isExpired 
                  ? "Your subscription plan has expired. Please renew to continue using premium features."
                  : "Current plan does not allow this feature."}
              </p>
              
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    onClose();
                    router.push("/plans");
                  }}
                  className="w-full py-3.5 px-4 text-white font-bold rounded-xl shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{ background: 'linear-gradient(to right, #f59e0b, #f97316)', boxShadow: '0 10px 15px -3px rgba(249, 115, 22, 0.2)' }}
                >
                  Upgrade Now
                </button>
                <button
                  onClick={onClose}
                  className="w-full py-3.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
