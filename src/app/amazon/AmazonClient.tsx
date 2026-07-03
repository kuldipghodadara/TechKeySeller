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
import { FEATURES, FeatureKey } from "@/constants/features";

export default function AmazonPage() {
  const { checkAccess } = useFeatureAccess();
  const [files, setFiles] = useState<File[]>([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const [processState, setProcessState] = useState<"idle" | "processing" | "completed">("idle");
  const [loaderMessage, setLoaderMessage] = useState("");
  const [loaderProgress, setLoaderProgress] = useState(0);
  const [croppedPdfBlob, setCroppedPdfBlob] = useState<Blob | null>(null);
  const [totalLabels, setTotalLabels] = useState(0);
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

  // Perform PDF Crop / Page Splitting for Amazon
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
        { msg: "Analyzing Page Layouts...", progress: 40 },
        { msg: "Splitting Labels & Removing Invoices...", progress: 70 },
        { msg: "Preparing Download...", progress: 90 },
      ];

      // Step-by-step progress UI simulation
      for (const item of messages) {
        setLoaderMessage(item.msg);
        setLoaderProgress(item.progress);
        await new Promise(r => setTimeout(r, 600));
      }

      // Amazon PDF splitting logic
      const finalDoc = await PDFDocument.create();
      let labelCount = 0;

      for (const file of files) {
        const arrayBuffer = await file.arrayBuffer();
        const srcDoc = await PDFDocument.load(arrayBuffer);
        const pageIndices = srcDoc.getPageIndices();

        for (const pageIdx of pageIndices) {
          // Keep only odd pages (Page 1, 3, 5...) which correspond to 0, 2, 4... indices
          // Remove even pages (Page 2, 4, 6...) which contain the invoices (1, 3, 5... indices)
          if (pageIdx % 2 !== 0) {
            continue;
          }

          const [copiedPage] = await finalDoc.copyPages(srcDoc, [pageIdx]);
          finalDoc.addPage(copiedPage);
          labelCount++;
        }
      }

      if (labelCount === 0) {
        throw new Error("No labels found to extract.");
      }

      const pdfBytes = await finalDoc.save();
      const blob = new Blob([pdfBytes as any], { type: "application/pdf" });

      setCroppedPdfBlob(blob);
      setTotalLabels(labelCount);
      setLoaderMessage("Download Ready");
      setLoaderProgress(100);

      await new Promise(r => setTimeout(r, 400));
      setProcessState("completed");
      toast.success("✅ Amazon PDF Processed Successfully");

    } catch (err: any) {
      console.error("Amazon processing failed:", err);
      setProcessState("idle");
      toast.error(`❌ Processing Failed: ${err.message || "An unexpected error occurred."}`);
    }
  };

  // Download Processed PDF
  const handleDownload = () => {
    if (!croppedPdfBlob) return;
    const url = URL.createObjectURL(croppedPdfBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `TechKeySeller_Amazon_Labels_${Date.now()}.pdf`;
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
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-600 uppercase tracking-wider"
        >
          Amazon Label Tool
        </motion.div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Amazon PDF Label Splitter & Cropper
        </h1>
        <p className="text-base sm:text-lg text-slate-600 font-medium max-w-2xl mx-auto">
          Discard invoices and extract shipping labels instantly. Our tool automatically keeps label pages (odd pages) and removes tax invoices (even pages).
        </p>
      </section>

      {/* 2. PROCESS FLOW */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex gap-4 items-start">
          <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center font-bold text-lg shrink-0">
            1
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-1">Remove Invoices</h3>
            <p className="text-sm text-slate-500 font-medium">
              Upload multi-order PDFs. We automatically keep only the shipping labels and discard the invoice pages.
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex gap-4 items-start">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-lg shrink-0">
            2
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-1">Download Labels</h3>
            <p className="text-sm text-slate-500 font-medium">
              Get clean, print-ready shipping labels merged into one document. Ready to stick on thermal tags.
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

                <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200/60 px-3 py-1 rounded-full">
                  Supports multiple PDF documents
                </span>
              </div>

              {/* Selected Files List */}
              {files.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-2">
                    <FileText size={16} className="text-blue-600" />
                    Selected Files ({files.length})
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
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-lg hover:shadow-blue-500/25 disabled:from-slate-200 disabled:to-slate-300 disabled:shadow-none text-white py-4 rounded-2xl text-lg font-bold flex items-center justify-center gap-3 transition-all cursor-pointer"
              >
                <Crop size={22} />
                Process Amazon Labels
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
                    className="h-full bg-gradient-to-r from-blue-600 to-indigo-600"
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

          {/* STATE C: COMPLETED (Success Panel) */}
          {processState === "completed" && (
            <motion.div
              key="completed"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="py-10 flex flex-col items-center justify-center text-center space-y-8"
            >
              <div className="w-20 h-20 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/10 border border-blue-500/20">
                <CheckCircle2 size={42} />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Extraction Completed!
                </h3>
                <p className="text-slate-500 font-medium">
                  Successfully split and extracted {totalLabels} shipping label pages from the documents.
                </p>
              </div>

              {/* Success Stats Card */}
              <div className="grid grid-cols-2 gap-4 w-full max-w-sm bg-slate-50 border border-slate-100 rounded-2xl p-4">
                <div className="text-center p-2">
                  <p className="text-xs text-slate-400 font-semibold uppercase">Input Files</p>
                  <p className="text-2xl font-extrabold text-slate-800">{files.length}</p>
                </div>
                <div className="text-center p-2 border-l border-slate-200">
                  <p className="text-xs text-slate-400 font-semibold uppercase">Total Labels</p>
                  <p className="text-2xl font-extrabold text-slate-800">{totalLabels}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md pt-2">
                <button
                  onClick={handleDownload}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-lg hover:shadow-blue-500/20 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-all text-base"
                >
                  <FileDown size={20} />
                  Download Processed PDF
                </button>
                <button
                  onClick={handleReset}
                  className="px-6 py-4 bg-white border border-slate-200 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700 text-slate-600 font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-colors text-sm"
                >
                  <RefreshCw size={16} />
                  Process New Files
                </button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </section>

      {/* 4. FEATURES GRID */}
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
              title: "Extract Labels Only",
              desc: "Automatically filter out the invoice pages, keeping only the AWB shipping label pages to print.",
              feature: FEATURES.CROP
            },
            {
              title: "Single / Bulk Process",
              desc: "Upload one PDF containing multiple orders or multiple files at once. All labels are merged into one file.",
              feature: FEATURES.HIGH_QTY
            },
            {
              title: "100% Privacy Secured",
              desc: "Data processes entirely client-side. Your label PDFs never leave your browser or visit any remote servers.",
              feature: FEATURES.CROP
            },
            {
              title: "A6 Size Printer Ready",
              desc: "Discards the unnecessary A4 invoice page so you can print directly onto 4x6 thermal tags.",
              feature: FEATURES.CROP
            }
          ]).map((item, idx) => {
            const isAmber = idx % 2 === 1;
            return (
            <div
              key={idx}
              onClick={() => {
                if (checkAccess(item.feature)) {
                  toast.success(`${item.title} logic will be executed here!`);
                }
              }}
              className={`bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between cursor-pointer hover:shadow-md transition-all group ${isAmber ? 'hover:border-amber-500/30' : 'hover:border-blue-500/30'}`}
            >
              <div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold mb-4 group-hover:scale-110 transition-transform ${isAmber ? 'bg-amber-500/10 text-amber-600' : 'bg-blue-500/10 text-blue-600'}`}>
                  {idx + 1}
                </div>
                <h3 className={`font-bold text-slate-900 mb-2 text-base leading-tight transition-colors ${isAmber ? 'group-hover:text-amber-600' : 'group-hover:text-blue-600'}`}>{item.title}</h3>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">{item.desc}</p>
              </div>
            </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
