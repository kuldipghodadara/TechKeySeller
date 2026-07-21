"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";
import {
  Upload, FileText, Trash2, CheckCircle2,
  RefreshCw, FileDown, Crop, ArrowRight,
  Download, Settings, Layers, HelpCircle,
  Sparkles
} from "lucide-react";
import { useFeatureAccess } from "@/hooks/useFeatureAccess";
import { useAuth } from "@/contexts/AuthContext";
import { FeatureKey } from "@/constants/features";
import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";
import { parsePdfFile } from "@/utils/pdfParser";
import { processFlipkartPDFs, FlipkartSortingMode, GeneratedFile } from "@/utils/flipkartEngine";
import { triggerStaggeredDownloads } from "@/utils/downloadFile";

export default function FlipkartPage() {
  const { checkAccess } = useFeatureAccess();
  const { user } = useAuth();
  const isLoggedIn = !!user;
  const [files, setFiles] = useState<File[]>([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const [processState, setProcessState] = useState<"idle" | "processing" | "completed">("idle");
  const [loaderMessage, setLoaderMessage] = useState("");
  const [loaderProgress, setLoaderProgress] = useState(0);
  const [totalLabels, setTotalLabels] = useState(0);
  const [higherQtyTotal, setHigherQtyTotal] = useState(0);
  const [generatedFiles, setGeneratedFiles] = useState<GeneratedFile[]>([]);
  const [sortingMode, setSortingMode] = useState<FlipkartSortingMode>("none");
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

  const handleCrop = async () => {
    if (files.length === 0) {
      toast.warning("⚠ Invalid PDF: Please upload at least one PDF file.");
      return;
    }

    setProcessState("processing");
    toast.info("ℹ Processing Started");

    try {
      let extractedDataArray = [];
      for (let i = 0; i < files.length; i++) {
        const { data, srcBlob } = await parsePdfFile(files[i]);
        extractedDataArray.push({ data, srcBlob, fileName: files[i].name });
      }

      const stats = await processFlipkartPDFs(
        extractedDataArray,
        { sortingMode },
        (msg, pct) => {
          setLoaderMessage(msg);
          setLoaderProgress(pct);
        }
      );

      setTotalLabels(stats.totalLabels);
      setHigherQtyTotal(stats.higherQtyTotal);
      setGeneratedFiles(stats.generatedFiles);

      setLoaderMessage("Download Ready");
      setLoaderProgress(100);

      await new Promise((r) => setTimeout(r, 400));

      setProcessState("completed");
      toast.success("✅ PDF Cropped Successfully");
    } catch (err: any) {
      console.error(err);

      setProcessState("idle");

      toast.error(
        `❌ Processing Failed: ${err.message || "An unexpected error occurred."
        }`
      );
    }
  };

  // Download Cropped PDF
  const handleDownload = () => {
    if (generatedFiles.length === 0) return;
    triggerStaggeredDownloads(generatedFiles);
    toast.success(`Started downloading ${generatedFiles.length} file(s)!`);
  };

  // Reset Cropper
  const handleReset = () => {
    setFiles([]);
    setProcessState("idle");
    setGeneratedFiles([]);
    setTotalLabels(0);
    setHigherQtyTotal(0);
    setLoaderProgress(0);
    setLoaderMessage("");
    setSortingMode("none");
  };

  return (
    <PageWithAdsLayout>
      <div className="space-y-12 max-w-4xl mx-auto">

      {/* 1. HERO SECTION */}
      <section className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-bold text-blue-600 uppercase tracking-wider"
        >
          Flipkart Label Tool
        </motion.div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Flipkart PDF Crop & Download Tool
        </h1>
        <p className="text-base sm:text-lg text-slate-600 font-medium max-w-2xl mx-auto">
          Crop, Process and Download Flipkart shipping labels instantly. Our tool automatically converts labels to 4x4 thermal format.
        </p>
      </section>

      {/* 2. PROCESS FLOW */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex gap-4 items-start">
          <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center font-bold text-lg shrink-0">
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
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-lg shrink-0">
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
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-6"
            >
              {/* Sorting Mode Selection */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-2 mb-4">
                  <Layers size={16} className="text-blue-600" />
                  Sorting Mode
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className={`relative cursor-pointer p-4 rounded-xl border-2 transition-all ${sortingMode === 'none' ? 'border-blue-500 bg-blue-50/50' : 'border-slate-200 bg-white hover:border-slate-300'} ${!isLoggedIn ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    <input type="radio" name="sortingMode" value="none" checked={sortingMode === 'none'} onChange={() => setSortingMode('none')} className="hidden" disabled={!isLoggedIn} />
                    <div className="font-bold text-slate-800 text-sm mb-1">No Sort</div>
                    <p className="text-xs text-slate-500">Keep original order</p>
                    {!isLoggedIn && <div className="absolute top-2 right-2 text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold">Login Required</div>}
                  </label>
                  <label className={`relative cursor-pointer p-4 rounded-xl border-2 transition-all ${sortingMode === 'sku-zone' ? 'border-blue-500 bg-blue-50/50' : 'border-slate-200 bg-white hover:border-slate-300'} ${!isLoggedIn ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    <input type="radio" name="sortingMode" value="sku-zone" checked={sortingMode === 'sku-zone'} onChange={() => setSortingMode('sku-zone')} className="hidden" disabled={!isLoggedIn} />
                    <div className="font-bold text-slate-800 text-sm mb-1">SKU → Zone</div>
                    <p className="text-xs text-slate-500">Sorts by SKU first, then Zone</p>
                    {!isLoggedIn && <div className="absolute top-2 right-2 text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold">Login Required</div>}
                  </label>
                  <label className={`relative cursor-pointer p-4 rounded-xl border-2 transition-all ${sortingMode === 'zone-sku' ? 'border-blue-500 bg-blue-50/50' : 'border-slate-200 bg-white hover:border-slate-300'} ${!isLoggedIn ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    <input type="radio" name="sortingMode" value="zone-sku" checked={sortingMode === 'zone-sku'} onChange={() => setSortingMode('zone-sku')} className="hidden" disabled={!isLoggedIn} />
                    <div className="font-bold text-slate-800 text-sm mb-1">Zone → SKU</div>
                    <p className="text-xs text-slate-500">Sorts by Zone first, then SKU</p>
                    {!isLoggedIn && <div className="absolute top-2 right-2 text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold">Login Required</div>}
                  </label>
                </div>
              </div>

              {/* Upload Zone */}
              <div
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center gap-4 ${isDragActive
                  ? "border-blue-500 bg-blue-500/5 scale-[0.99]"
                  : "border-slate-300 hover:border-blue-500 hover:bg-slate-50"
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

                <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center shadow-inner">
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
                    <FileText size={16} className="text-blue-600" />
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
                className="w-full text-white py-4 rounded-2xl text-lg font-bold flex items-center justify-center gap-3 transition-all cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
                style={{ background: files.length === 0 ? '' : 'linear-gradient(to right, #2563eb, #4f46e5)', boxShadow: files.length === 0 ? 'none' : '0 10px 15px -3px rgba(37, 99, 235, 0.25)' }}
              >
                <Crop size={22} />
                Process Flipkart Labels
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
                <div className="absolute inset-0 rounded-full border-4 border-t-blue-600 border-r-blue-600 animate-spin" />
                <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center shadow-inner">
                  <Crop size={28} className="text-blue-600 animate-pulse" />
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
                    className="h-full"
                    style={{ background: 'linear-gradient(to right, #2563eb, #4f46e5)' }}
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
                  We successfully compiled and formatted your Flipkart labels.
                </p>
              </div>

              {/* Success Stats Card */}
              <div className="grid grid-cols-2 gap-4 w-full max-w-sm bg-slate-50 border border-slate-100 rounded-2xl p-4">
                <div className="text-center p-2">
                  <p className="text-xs text-slate-400 font-semibold uppercase">Total Labels</p>
                  <p className="text-2xl font-extrabold text-slate-800">{totalLabels}</p>
                </div>
                <div className="text-center p-2 border-l border-slate-200">
                  <p className="text-xs text-slate-400 font-semibold uppercase">High Qty</p>
                  <p className="text-2xl font-extrabold text-slate-800">
                    {higherQtyTotal}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md pt-2">
                <button
                  onClick={handleDownload}
                  className="flex-1 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-all text-base"
                  style={{ background: 'linear-gradient(to right, #10b981, #0d9488)', boxShadow: '0 10px 15px -3px rgba(16, 185, 129, 0.2)' }}
                >
                  <FileDown size={20} />
                  Download Files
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

      {/* NEW SECTION: "our new features we build great." (From third image styling for Flipkart) */}
      <section className="space-y-10 pt-8 border-t border-slate-100">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Features
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            our new features we build great.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {([] as {title: string, desc: string, feature: FeatureKey}[]).concat([
            {
              title: "Bulk Order Process",
              desc: "Process all of your picklists in bulk with a single click in a matter of minutes.",
              feature: "high_qty"
            },
            {
              title: "Bulk Create Picklist",
              desc: "Generate all pickup lists based on order tags with a single click.",
              feature: "high_qty"
            },
            {
              title: "Process IMEI Orders",
              desc: "Software will automatically retrieve and match IMEI numbers to electronic items.",
              feature: "sort_sku"
            },
            {
              title: "SKU Wise labels",
              desc: "Sort labels dynamically by SKU categories, separate multi-orders and packing parameters.",
              feature: "sort_sku"
            }
          ]).map((item, idx) => (
            <div
              key={idx}
              onClick={() => {
                if (checkAccess(item.feature)) {
                  toast.success(`${item.title} logic will be executed here!`);
                }
              }}
              className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between cursor-pointer hover:shadow-md hover:border-blue-500/30 transition-all group"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold mb-4 group-hover:scale-110 transition-transform">
                  {idx + 1}
                </div>
                <h3 className="font-bold text-slate-900 mb-2 text-base leading-tight group-hover:text-blue-600 transition-colors">{item.title}</h3>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DESKTOP APPLICATION MOCKUP */}
      {/*    <section className="relative glass border border-slate-200/50 rounded-3xl p-6 sm:p-10 shadow-sm overflow-hidden flex flex-col lg:flex-row gap-8 items-center">
        <div className="flex-1 space-y-4 text-left">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
            Flipkart Invoice Cropper Desktop
          </h3>
          <p className="text-sm text-slate-600 font-medium leading-relaxed">
            Download our lightweight desktop application to crop and process Flipkart shipping labels offline in bulk.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => {
                toast.success("✅ Download Started: labelprime_flipkart_cropper.exe");
                toast.info("ℹ Starting client package installer download...");
              }}
              className="px-6 py-3 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer hover:shadow-lg transition-all"
              style={{ background: 'linear-gradient(to right, #2563eb, #4f46e5)' }}
            >
              Download Desktop Client (Windows)
            </button>
          </div>
        </div>

        <div className="flex-1 w-full max-w-md bg-slate-950 rounded-2xl border border-slate-800 p-2 shadow-2xl relative">
          <div className="flex items-center gap-1.5 px-3 py-1.5 border-b border-slate-900/60">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
            <span className="text-[10px] text-slate-600 font-mono ml-4 select-none">FlipkartInvoiceCropper v1.0.6</span>
          </div>
          <div className="p-6 text-center space-y-4">
            <div className="border border-dashed border-slate-850 rounded-xl p-8 bg-slate-900/40 flex flex-col items-center justify-center gap-3">
              <Upload className="text-blue-500 animate-bounce" size={24} />
              <p className="text-xs text-slate-400 font-mono">Drag & Drop Files Here</p>
            </div>
            <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono pt-2">
              <span>Client ID: 198</span>
              <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">Update Plan</span>
            </div>
          </div>
        </div>
      </section>   */}
      </div>
    </PageWithAdsLayout>
  );
}
