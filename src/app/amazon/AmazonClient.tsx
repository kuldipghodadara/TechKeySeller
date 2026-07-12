"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";
import { useFeatureAccess } from "@/hooks/useFeatureAccess";
import { useDragAndDropFileUpload } from "@/hooks/useDragAndDropFileUpload";
import { triggerBlobDownload } from "@/utils/downloadFile";
import { FEATURES, FeatureKey } from "@/constants/features";
import HeroSection from "@/components/marketplace/HeroSection";
import ProcessFlowSteps from "@/components/marketplace/ProcessFlowSteps";
import PdfDropzone from "@/components/marketplace/PdfDropzone";
import SelectedFilesList from "@/components/marketplace/SelectedFilesList";
import ProcessTriggerButton from "@/components/marketplace/ProcessTriggerButton";
import ProcessingLoader from "@/components/marketplace/ProcessingLoader";
import CompletedPanel from "@/components/marketplace/CompletedPanel";
import FeatureGrid from "@/components/marketplace/FeatureGrid";
import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";

const FEATURE_ITEMS: { title: string; desc: string; feature: FeatureKey }[] = [
  {
    title: "Extract Labels Only",
    desc: "Automatically filter out the invoice pages, keeping only the AWB shipping label pages to print.",
    feature: FEATURES.CROP,
  },
  {
    title: "Single / Bulk Process",
    desc: "Upload one PDF containing multiple orders or multiple files at once. All labels are merged into one file.",
    feature: FEATURES.HIGH_QTY,
  },
  {
    title: "100% Privacy Secured",
    desc: "Data processes entirely client-side. Your label PDFs never leave your browser or visit any remote servers.",
    feature: FEATURES.CROP,
  },
  {
    title: "A6 Size Printer Ready",
    desc: "Discards the unnecessary A4 invoice page so you can print directly onto 4x6 thermal tags.",
    feature: FEATURES.CROP,
  },
];

export default function AmazonPage() {
  const { checkAccess } = useFeatureAccess();
  const {
    files,
    isDragActive,
    fileInputRef,
    removeFile,
    clearFiles,
    handleDrag,
    handleDrop,
    handleFileInput,
    openFileDialog,
  } = useDragAndDropFileUpload();

  const [processState, setProcessState] = useState<"idle" | "processing" | "completed">("idle");
  const [loaderMessage, setLoaderMessage] = useState("");
  const [loaderProgress, setLoaderProgress] = useState(0);
  const [croppedPdfBlob, setCroppedPdfBlob] = useState<Blob | null>(null);
  const [totalLabels, setTotalLabels] = useState(0);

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

  const handleDownload = () => {
    if (!croppedPdfBlob) return;
    triggerBlobDownload(croppedPdfBlob, `labelprime_Amazon_Labels_${Date.now()}.pdf`);
  };

  const handleReset = () => {
    clearFiles();
    setProcessState("idle");
    setCroppedPdfBlob(null);
    setTotalLabels(0);
    setLoaderProgress(0);
    setLoaderMessage("");
  };

  return (
    <PageWithAdsLayout>
      <div className="space-y-12 max-w-4xl mx-auto">

      <HeroSection
        kicker="Amazon Label Tool"
        title="Amazon PDF Label Splitter & Cropper"
        description="Discard invoices and extract shipping labels instantly. Our tool automatically keeps label pages (odd pages) and removes tax invoices (even pages)."
        kickerClassName="bg-amber-500/10 border border-amber-500/20 text-amber-600"
      />

      <ProcessFlowSteps
        steps={[
          { title: "Remove Invoices", description: "Upload multi-order PDFs. We automatically keep only the shipping labels and discard the invoice pages." },
          { title: "Download Labels", description: "Get clean, print-ready shipping labels merged into one document. Ready to stick on thermal tags.", badgeClassName: "bg-amber-500/10 text-amber-600" },
        ]}
      />

      {/* CORE TOOL CONTAINER */}
      <section className="bg-white rounded-3xl border border-slate-200/70 shadow-sm p-6 sm:p-10 relative overflow-hidden">

        <AnimatePresence mode="wait">

          {processState === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              <PdfDropzone
                isDragActive={isDragActive}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={openFileDialog}
                fileInputRef={fileInputRef}
                onFileInputChange={handleFileInput}
              />

              <SelectedFilesList files={files} onRemove={removeFile} heading="Selected Files" />

              <ProcessTriggerButton
                onClick={handleCrop}
                disabled={files.length === 0}
                label="Process Amazon Labels"
              />
            </motion.div>
          )}

          {processState === "processing" && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <ProcessingLoader message={loaderMessage} progress={loaderProgress} />
            </motion.div>
          )}

          {processState === "completed" && (
            <motion.div
              key="completed"
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
            >
              <CompletedPanel
                title="Extraction Completed!"
                description={`Successfully split and extracted ${totalLabels} shipping label pages from the documents.`}
                stats={[
                  { label: "Input Files", value: String(files.length) },
                  { label: "Total Labels", value: String(totalLabels) },
                ]}
                onDownload={handleDownload}
                onReset={handleReset}
                downloadLabel="Download Processed PDF"
                resetLabel="Process New Files"
              />
            </motion.div>
          )}

        </AnimatePresence>
      </section>

      <FeatureGrid
        features={FEATURE_ITEMS}
        onFeatureClick={(item) => {
          if (checkAccess(item.feature)) {
            toast.success(`${item.title} logic will be executed here!`);
          }
        }}
      />

      </div>
    </PageWithAdsLayout>
  );
}
