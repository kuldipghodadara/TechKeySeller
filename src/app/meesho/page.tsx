"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";
import { useQuery } from "@tanstack/react-query";
import { 
  Upload, FileText, Trash2, CheckCircle2, 
  ArrowRight, RefreshCw, AlertCircle, FileDown,
  Crop, Download, Settings, Layers, HelpCircle,
  ChevronDown, ChevronUp, Sparkles, Check
} from "lucide-react";

interface Plan {
  id: string;
  name: string;
  duration: number;
  price: number; // in paise
  features: string[];
  is_active: boolean;
}

const fetchPlans = async (): Promise<Plan[]> => {
  const res = await fetch("https://techkeysellermeesho.vercel.app/api/plans");
  if (!res.ok) throw new Error("Failed to fetch plans");
  return res.json();
};

export default function MeeshoPage() {
  const { data: plans } = useQuery<Plan[]>({
    queryKey: ["plans"],
    queryFn: fetchPlans,
  });

  const [files, setFiles] = useState<File[]>([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const [processState, setProcessState] = useState<"idle" | "processing" | "completed">("idle");
  const [loaderMessage, setLoaderMessage] = useState("");
  const [loaderProgress, setLoaderProgress] = useState(0);
  const [croppedPdfBlob, setCroppedPdfBlob] = useState<Blob | null>(null);
  const [totalLabels, setTotalLabels] = useState(0);
  const [expandedPlanId, setExpandedPlanId] = useState<string | null>(null);
  const [downloadingPlanId, setDownloadingPlanId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag-and-drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      addFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      addFiles(Array.from(e.target.files));
    }
  };

  const addFiles = (newFiles: File[]) => {
    const validFiles = newFiles.filter(file => {
      const isPdf = file.type === "application/pdf";
      if (!isPdf) {
        toast.warning(`⚠ Invalid PDF: "${file.name}" is not a valid PDF document.`);
      }
      return isPdf;
    });

    if (validFiles.length === 0) return;

    setFiles(prev => {
      // Prevent duplicates
      const uniqueFiles = [...prev];
      validFiles.forEach(vf => {
        if (!uniqueFiles.some(uf => uf.name === vf.name)) {
          uniqueFiles.push(vf);
        }
      });
      return uniqueFiles;
    });
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  // Perform PDF Crop
  const handleCrop = async () => {
    if (files.length === 0) {
      toast.warning("⚠ Invalid PDF: Please upload at least one PDF file.");
      return;
    }

    setProcessState("processing");
    toast.info("ℹ Processing Started");

    try {
      const messages = [
        { msg: "Uploading PDF...", progress: 20 },
        { msg: "Processing PDF...", progress: 40 },
        { msg: "Cropping Pages...", progress: 70 },
        { msg: "Preparing Download...", progress: 90 },
      ];

      // Step-by-step progress UI simulation
      for (const item of messages) {
        setLoaderMessage(item.msg);
        setLoaderProgress(item.progress);
        await new Promise(r => setTimeout(r, 600));
      }

      // PDF crop logic
      const finalDoc = await PDFDocument.create();
      let labelCount = 0;

      for (const file of files) {
        const arrayBuffer = await file.arrayBuffer();
        const srcDoc = await PDFDocument.load(arrayBuffer);
        const pageIndices = srcDoc.getPageIndices();

        for (const pageIdx of pageIndices) {
          const [copiedPage] = await finalDoc.copyPages(srcDoc, [pageIdx]);
          const { height } = copiedPage.getSize();
          
          // Crop configuration
          const DIM = 600.36;
          copiedPage.setCropBox(0, height - DIM, DIM, DIM);
          
          finalDoc.addPage(copiedPage);
          labelCount++;
        }
      }

      if (labelCount === 0) {
        throw new Error("No pages found to crop.");
      }

      const pdfBytes = await finalDoc.save();
      const blob = new Blob([pdfBytes as any], { type: "application/pdf" });
      
      setCroppedPdfBlob(blob);
      setTotalLabels(labelCount);
      setLoaderMessage("Download Ready");
      setLoaderProgress(100);
      
      await new Promise(r => setTimeout(r, 400));
      setProcessState("completed");
      toast.success("✅ PDF Cropped Successfully");

    } catch (err: any) {
      console.error("Meesho processing failed:", err);
      setProcessState("idle");
      toast.error(`❌ Processing Failed: ${err.message || "An unexpected error occurred."}`);
    }
  };

  // Download Cropped PDF
  const handleDownload = () => {
    if (!croppedPdfBlob) return;
    const url = URL.createObjectURL(croppedPdfBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `TechKeySeller_Meesho_Cropped_${Date.now()}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Reset Cropper
  const handleReset = () => {
    setFiles([]);
    setProcessState("idle");
    setCroppedPdfBlob(null);
    setTotalLabels(0);
    setLoaderProgress(0);
    setLoaderMessage("");
  };

  return (
    <div className="space-y-12 max-w-4xl mx-auto">
      
      {/* 1. HERO SECTION */}
      <section className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs font-bold text-pink-600 uppercase tracking-wider"
        >
          Meesho Label Tool
        </motion.div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Meesho PDF Crop & Download Tool
        </h1>
        <p className="text-base sm:text-lg text-slate-600 font-medium max-w-2xl mx-auto">
          Crop, Process and Download Meesho shipping labels instantly. Our tool automatically converts labels to 4x4 thermal format.
        </p>
      </section>

      {/* 2. PROCESS FLOW */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex gap-4 items-start">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-500 flex items-center justify-center font-bold text-lg shrink-0">
            1
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-1">Crop PDF</h3>
            <p className="text-sm text-slate-500 font-medium">
              Upload your shipping label files. We crop them dynamically to standard 600.36 x 600.36 crop dimensions.
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex gap-4 items-start">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center font-bold text-lg shrink-0">
            2
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-1">Download PDF</h3>
            <p className="text-sm text-slate-500 font-medium">
              Get clean, print-ready cropped labels in one merged file. Instantly ready for shipping tags.
            </p>
          </div>
        </div>
      </section>

      {/* 3. CORE TOOL CONTAINER */}
      <section className="bg-white rounded-3xl border border-slate-200/70 shadow-sm p-6 sm:p-10 relative overflow-hidden">
        
        <AnimatePresence mode="wait">
          
          {/* STATE A: IDLE (Upload Form) */}
          {processState === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              {/* Drag and Drop Zone */}
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center gap-4 ${
                  isDragActive 
                    ? "border-pink-500 bg-pink-500/5 scale-[0.99]" 
                    : "border-slate-300 hover:border-pink-500 hover:bg-slate-50"
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileInput}
                  accept="application/pdf"
                  multiple
                  className="hidden"
                />
                
                <div className="w-16 h-16 rounded-2xl bg-pink-500/10 text-pink-500 flex items-center justify-center shadow-inner">
                  <Upload size={28} />
                </div>
                
                <div className="space-y-1">
                  <p className="text-base font-bold text-slate-800">
                    Drag & drop your PDF label files here
                  </p>
                  <p className="text-sm text-slate-400 font-medium">
                    or click to browse your local device
                  </p>
                </div>
                
                <span className="text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                  Supports multiple PDF documents
                </span>
              </div>

              {/* Uploaded Files List */}
              {files.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-2">
                    <FileText size={16} className="text-pink-500" />
                    Selected Documents ({files.length})
                  </h4>
                  <div className="max-h-60 overflow-y-auto divide-y divide-slate-100 border border-slate-100 rounded-xl">
                    {files.map((file, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3.5 bg-slate-50/50">
                        <div className="flex items-center gap-3 min-w-0">
                          <FileText size={18} className="text-slate-400 shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-700 truncate">{file.name}</p>
                            <p className="text-xs text-slate-400 font-medium">
                              {(file.size / 1024).toFixed(1)} KB
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile(idx);
                          }}
                          className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Crop Trigger Button */}
              <button
                onClick={handleCrop}
                disabled={files.length === 0}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:shadow-lg hover:shadow-pink-500/25 disabled:from-slate-200 disabled:to-slate-300 disabled:shadow-none text-white py-4 rounded-2xl text-lg font-bold flex items-center justify-center gap-3 transition-all cursor-pointer"
              >
                <Crop size={22} />
                Crop Meesho Labels
              </button>

            </motion.div>
          )}

          {/* STATE B: PROCESSING (Animated Loader & Console log) */}
          {processState === "processing" && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-12 flex flex-col items-center justify-center text-center space-y-8"
            >
              {/* Spinner */}
              <div className="relative w-24 h-24">
                <div className="absolute inset-0 rounded-full border-4 border-slate-100" />
                <div className="absolute inset-0 rounded-full border-4 border-t-pink-500 border-r-pink-500 animate-spin" />
                <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center shadow-inner">
                  <Crop size={28} className="text-pink-500 animate-pulse" />
                </div>
              </div>

              {/* Progress Bar & Text */}
              <div className="space-y-3 w-full max-w-md">
                <h3 className="text-xl font-bold text-slate-800 tracking-tight">
                  {loaderMessage}
                </h3>
                <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden relative border border-slate-200/50">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${loaderProgress}%` }}
                    className="h-full bg-gradient-to-r from-pink-500 to-purple-600"
                  />
                </div>
                <p className="text-xs text-slate-400 font-mono">
                  Progress: {loaderProgress}% | Processing on sandbox engine
                </p>
              </div>

              {/* Skeleton Loaders */}
              <div className="w-full max-w-md border border-slate-100 rounded-2xl p-4 bg-slate-50/50 space-y-3">
                <div className="h-4 bg-slate-200/80 rounded-lg w-1/3 animate-pulse" />
                <div className="h-3 bg-slate-200/80 rounded-lg w-full animate-pulse" />
                <div className="h-3 bg-slate-200/80 rounded-lg w-3/4 animate-pulse" />
              </div>

            </motion.div>
          )}

          {/* STATE C: COMPLETED */}
          {processState === "completed" && (
            <motion.div
              key="completed"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="py-10 flex flex-col items-center justify-center text-center space-y-8"
            >
              <div className="w-20 h-20 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/10 border border-emerald-500/20">
                <CheckCircle2 size={42} />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Crop Process Complete!
                </h3>
                <p className="text-slate-500 font-medium">
                  We successfully compiled and formatted your Meesho labels.
                </p>
              </div>

              {/* Success Stats Card */}
              <div className="grid grid-cols-2 gap-4 w-full max-w-sm bg-slate-50 border border-slate-100 rounded-2xl p-4">
                <div className="text-center p-2">
                  <p className="text-xs text-slate-400 font-semibold uppercase">Total Pages</p>
                  <p className="text-2xl font-extrabold text-slate-800">{totalLabels}</p>
                </div>
                <div className="text-center p-2 border-l border-slate-200">
                  <p className="text-xs text-slate-400 font-semibold uppercase">File Size</p>
                  <p className="text-2xl font-extrabold text-slate-800">
                    {croppedPdfBlob ? `${(croppedPdfBlob.size / 1024).toFixed(1)} KB` : "N/A"}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md pt-2">
                <button
                  onClick={handleDownload}
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 hover:shadow-lg hover:shadow-emerald-500/20 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-all text-base"
                >
                  <FileDown size={20} />
                  Download Crop PDF
                </button>
                <button
                  onClick={handleReset}
                  className="px-6 py-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-colors text-sm"
                >
                  <RefreshCw size={16} />
                  Crop More Files
                </button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </section>

      {/* NEW SECTION: "our new features we build great." (From third image) */}
      <section className="space-y-10 pt-8 border-t border-slate-100">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold text-pink-600 bg-pink-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Features
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            our new features we build great.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Remove Blank Page From PDF",
              desc: "Automatically detects and deletes blank pages or extra billing invoices from your labels."
            },
            {
              title: "SKU & Courier Company wise label",
              desc: "Sort labels dynamically by SKU categories and Courier partner groups for quick sorting."
            },
            {
              title: "Get Summary File",
              desc: "Generate and download a summarized CSV report containing total quantities, SKU tallies, and labels count."
            },
            {
              title: "Multi Account File Process",
              desc: "Process files from multiple different seller accounts simultaneously without crossing data inputs."
            }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-500 flex items-center justify-center font-bold mb-4">
                  {idx + 1}
                </div>
                <h3 className="font-bold text-slate-900 mb-2 text-base leading-tight">{item.title}</h3>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DESKTOP APPLICATION MOCKUP (From third image) */}
      <section className="relative glass border border-slate-200/50 rounded-3xl p-6 sm:p-10 shadow-sm overflow-hidden flex flex-col lg:flex-row gap-8 items-center">
        <div className="flex-1 space-y-4 text-left">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
            Meesho Invoice Cropper Desktop
          </h3>
          <p className="text-sm text-slate-600 font-medium leading-relaxed">
            Prefer an offline solution? Download our lightweight desktop utility client. Drag and drop PDF label sheets instantly right from your Windows desktop.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button 
              onClick={() => {
                toast.success("✅ Download Started: techkeyseller_meesho_cropper.exe");
                toast.info("ℹ Starting client package installer download...");
              }}
              className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer hover:shadow-lg transition-all"
            >
              Download Desktop Client (Windows)
            </button>
          </div>
        </div>

        {/* Windows Mockup */}
        <div className="flex-1 w-full max-w-md bg-slate-950 rounded-2xl border border-slate-800 p-2 shadow-2xl relative">
          <div className="flex items-center gap-1.5 px-3 py-1.5 border-b border-slate-900/60">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
            <span className="text-[10px] text-slate-600 font-mono ml-4 select-none">MeeshoInvoiceCropper v1.0.6</span>
          </div>
          <div className="p-6 text-center space-y-4">
            <div className="border border-dashed border-slate-850 rounded-xl p-8 bg-slate-900/40 flex flex-col items-center justify-center gap-3">
              <Upload className="text-pink-500 animate-bounce" size={24} />
              <p className="text-xs text-slate-400 font-mono">Drag & Drop Files Here</p>
            </div>
            <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono pt-2">
              <span>Client ID: 156</span>
              <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">Update Plan</span>
            </div>
          </div>
        </div>
      </section>

      {/* PLANS & SUBSCRIPTION LIST (API Integration - from second image pricing page) */}
      <section className="space-y-8 pt-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Meesho Subscription Pricing
          </h2>
          <p className="text-sm text-slate-500 font-medium">
            Choose a plan that fits your packing frequency. Get instant cropping, sorting, and reporting tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans && plans.map((plan) => {
            const isExpanded = expandedPlanId === plan.id;
            const isDownloading = downloadingPlanId === plan.id;
            const formattedPrice = (plan.price / 100).toLocaleString("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 2
            });

            return (
              <div 
                key={plan.id}
                className={`bg-white rounded-[2rem] p-6 border transition-all duration-300 flex flex-col justify-between hover:shadow-xl ${
                  plan.is_active ? "border-slate-200/80 shadow-sm" : "border-slate-200/40 opacity-70"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-extrabold uppercase bg-pink-100 text-pink-700 px-2.5 py-1 rounded-full">
                      {plan.is_active ? "Active Model" : "Inactive"}
                    </span>
                    {plan.is_active && (
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 capitalize">
                      {plan.name} Plan
                    </h3>
                    <p className="text-xs text-slate-400 font-semibold font-mono">
                      Validity: {plan.duration} {plan.duration === 1 ? "Month" : "Months"}
                    </p>
                  </div>

                  <div className="py-2">
                    <p className="text-2xl font-extrabold text-slate-900">{formattedPrice}</p>
                    <p className="text-[10px] font-bold text-slate-400 mt-0.5 uppercase">Inclusive of server fees</p>
                  </div>

                  <hr className="border-slate-100" />

                  {/* Features List */}
                  <div>
                    <button
                      onClick={() => setExpandedPlanId(isExpanded ? null : plan.id)}
                      className="w-full flex items-center justify-between text-[11px] font-bold text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-wider py-1.5 cursor-pointer"
                    >
                      <span>Show Included Features</span>
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <ul className="space-y-2 pt-2">
                            {plan.features.map((feat, fIdx) => (
                              <li key={fIdx} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                                <Check size={12} className="text-emerald-500 shrink-0" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setDownloadingPlanId(plan.id);
                      setTimeout(() => {
                        setDownloadingPlanId(null);
                        toast.success("✅ Free trial download started!");
                        // Mock invoice/link download
                        const el = document.createElement("a");
                        const file = new Blob([
                          `TechKeySeller Client Receipt\n============================\nPlan Name: ${plan.name.toUpperCase()}\nPrice: ${formattedPrice}\nDuration: ${plan.duration} Months\n`
                        ], { type: 'text/plain' });
                        el.href = URL.createObjectURL(file);
                        el.download = `TechKeySeller_${plan.name}_Trial.txt`;
                        document.body.appendChild(el);
                        el.click();
                        document.body.removeChild(el);
                      }, 1200);
                    }}
                    disabled={isDownloading || !plan.is_active}
                    className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:shadow-md text-white py-3 rounded-xl text-xs font-bold cursor-pointer flex items-center justify-center gap-2 transition-all"
                  >
                    {isDownloading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : "Try For Free"}
                  </button>
                  <button
                    onClick={() => setExpandedPlanId(isExpanded ? null : plan.id)}
                    className="w-full bg-slate-50 hover:bg-slate-100 text-slate-600 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer text-center"
                  >
                    {isExpanded ? "Hide Details" : "Read More"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
