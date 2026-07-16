import { motion } from "framer-motion";
import { Crop } from "lucide-react";

interface ProcessingLoaderProps {
  message: string;
  progress: number;
}

export default function ProcessingLoader({ message, progress }: ProcessingLoaderProps) {
  return (
    <div className="py-12 flex flex-col items-center justify-center text-center space-y-8">
      {/* Spinner */}
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 rounded-full border-4 border-slate-100" />
        <div className="absolute inset-0 rounded-full border-4 border-t-blue-600 border-r-blue-600 animate-spin" />
        <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center shadow-inner">
          <Crop size={28} className="text-blue-600 animate-pulse" />
        </div>
      </div>

      {/* Progress Bar & Text */}
      <div className="space-y-3 w-full max-w-md">
        <h3 className="text-xl font-bold text-slate-800 tracking-tight">{message}</h3>
        <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden relative border border-slate-200">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full"
            style={{ background: 'linear-gradient(to right, #2563eb, #4f46e5)' }}
          />
        </div>
        <p className="text-xs text-slate-400 font-mono">
          Progress: {progress}% | Processing on sandbox engine
        </p>
      </div>

      {/* Skeleton Loaders */}
      <div className="w-full max-w-md border border-slate-100 rounded-2xl p-4 bg-slate-50 space-y-3">
        <div className="h-4 bg-slate-200/80 rounded-lg w-1/3 animate-pulse" />
        <div className="h-3 bg-slate-200/80 rounded-lg w-full animate-pulse" />
        <div className="h-3 bg-slate-200/80 rounded-lg w-3/4 animate-pulse" />
      </div>
    </div>
  );
}
