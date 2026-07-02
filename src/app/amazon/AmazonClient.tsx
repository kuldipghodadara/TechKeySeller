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
          <div className="w-10 h-10 rounded-xl bg-amber-600/10 text-amber-600 flex items-center justify-center font-bold text-lg shrink-0">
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
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-600 flex items-center justify-center font-bold text-lg shrink-0">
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
                  ? "border-amber-500 bg-amber-500/5 scale-[0.99]"
                  : "border-slate-300 hover:border-amber-500 hover:bg-slate-50"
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

                <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center shadow-inner">
                  <Upload size={28} />
                </div>

                <div className="space-y-1">
                  <p className="text-base font-bold text-slate-800">
                    Drag & drop your PDF label files here
                  </p>
                  <p className="text-sm font-semibold text-slate-500">
                    or click to browse your local device
                  </p>
                </div>

                <span className="text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                  Supports multiple PDF documents
                </span>
              </div>

              {/* Selected Files List */}
              {files.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider pl-1">
                    Selected Files ({files.length})
                  </h3>
                  <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto pr-1">
                    {files.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-100 rounded-xl text-sm"
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <FileText size={18} className="text-amber-600 shrink-0" />
                          <span className="font-semibold text-slate-700 truncate">{file.name}</span>
                          <span className="text-xs text-slate-400 font-bold shrink-0">
                            ({(file.size / 1024 / 1024).toFixed(2)} MB)
                          </span>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile(idx);
                          }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end gap-3 pt-3">
                    <button
                      onClick={handleReset}
                      className="px-5 py-3 border border-slate-200 text-slate-600 font-bold rounded-xl text-sm hover:bg-slate-50 transition-colors"
                    >
                      Clear All
                    </button>
                    <button
                      onClick={handleCrop}
                      className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-xl text-sm shadow-md shadow-amber-500/25 hover:shadow-lg hover:shadow-amber-500/35 transition-all flex items-center gap-2"
                    >
                      Process Amazon labels
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* STATE B: PROCESSING (Loader) */}
          {processState === "processing" && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-12 flex flex-col items-center justify-center gap-6"
            >
              <div className="relative flex items-center justify-center">
                <div className="w-16 h-16 rounded-full border-4 border-amber-200 border-t-amber-600 animate-spin" />
                <Settings size={20} className="text-amber-600 absolute animate-pulse" />
              </div>
              <div className="text-center space-y-2 max-w-xs">
                <h3 className="font-extrabold text-slate-800 text-lg">
                  {loaderMessage}
                </h3>
                <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden relative border border-slate-200/50">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${loaderProgress}%` }}
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-500"
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Please do not close this window
                </p>
              </div>
            </motion.div>
          )}

          {/* STATE C: COMPLETED (Success Panel) */}
          {processState === "completed" && (
            <motion.div
              key="completed"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="py-6 text-center space-y-8"
            >
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shadow-inner">
                  <CheckCircle2 size={36} />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">
                  Extraction Completed!
                </h2>
                <p className="text-sm font-semibold text-slate-500 max-w-sm">
                  Successfully split and extracted {totalLabels} shipping label pages from the documents.
                </p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 max-w-md mx-auto grid grid-cols-2 gap-4">
                <div className="text-left space-y-1">
                  <span className="text-xs font-bold text-slate-400 uppercase">Input Files</span>
                  <p className="font-extrabold text-slate-800 text-base truncate">{files.length} PDFs</p>
                </div>
                <div className="text-left space-y-1">
                  <span className="text-xs font-bold text-slate-400 uppercase">Total Labels</span>
                  <p className="font-extrabold text-slate-800 text-base">{totalLabels} Pages</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 justify-center pt-2">

                <button
                  onClick={handleDownload}
                  className="px-8 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold rounded-xl text-sm shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/35 transition-all flex items-center gap-2 hover:scale-[1.01]"
                >
                  <Download size={16} />
                  Download Processed PDF
                </button>
                <button
                  onClick={handleReset}
                  className="px-6 py-3.5 border border-slate-200 text-slate-600 font-bold rounded-xl text-sm hover:bg-slate-50 transition-colors flex items-center gap-2"
                >
                  <RefreshCw size={14} />
                  Process New Files
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </section>

      {/* 4. OTHER DYNAMIC SERVICES GRID */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <Sparkles size={20} className="text-amber-500 shrink-0" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight">
            Our Features: We Build Great Solutions.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
          ]).map((item, idx) => (
            <div
              key={idx}
              onClick={() => {
                if (checkAccess(item.feature)) {
                  toast.success(`${item.title} logic will be executed here!`);
                }
              }}
              className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between cursor-pointer hover:shadow-md hover:border-amber-500/30 transition-all group"
            >
              <div>
                <h3 className="font-bold text-slate-800 mb-1 flex items-center gap-2 group-hover:text-amber-600 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-amber-500 group-hover:scale-125 transition-transform" />
                  {item.title}
                </h3>
                <p className="text-xs font-semibold text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. OFFLINE APP CTA SECTION */}
      {/*    <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-4 max-w-xl text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-400 text-xs font-bold uppercase tracking-wide">
            <Layers size={12} />
            Offline Desktop Client
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Need Offline Processing?
          </h2>
          <p className="text-sm text-slate-400 font-medium leading-relaxed">
            Download our lightweight desktop application to crop and process Amazon shipping labels offline in bulk without an active internet connection.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => {
                toast.success("✅ Download Started: techkeyseller_amazon_cropper.exe");
                toast.info("ℹ Starting client package installer download...");
              }}
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold px-6 py-3 rounded-xl text-sm shadow-lg shadow-amber-500/25 transition-all flex items-center gap-2"
            >
              <FileDown size={16} />
              Download Desktop App
            </button>
            <a
              href="/contact"
              className="border border-white/20 hover:bg-white/10 text-white font-bold px-5 py-3 rounded-xl text-sm transition-colors flex items-center gap-1.5"
            >
              <HelpCircle size={16} />
              Support Help
            </a>
          </div>
        </div>

        <div className="relative w-44 h-44 shrink-0 bg-white/5 border border-white/10 rounded-2xl flex flex-col justify-between p-4 shadow-2xl backdrop-blur-sm self-center">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-amber-500 tracking-widest uppercase">Amazon Client</span>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>

          <div className="font-mono text-[9px] text-slate-400 space-y-1">
            <p className="text-slate-500">&gt; npm run start</p>
            <p className="text-amber-400">Loading labels...</p>
            <p className="text-emerald-400">Merged & Split [OK]</p>
            <p className="text-slate-300">Ready to print.</p>
          </div>

          <div className="text-[10px] font-bold text-slate-500">
            v1.2.0-stable
          </div>
        </div>
      </section> */}

    </div>
  );
}
