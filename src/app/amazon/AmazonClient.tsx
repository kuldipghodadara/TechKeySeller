"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { LazyMotion, domAnimation, m, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useFeatureAccess } from "@/hooks/useFeatureAccess";
import { useDragAndDropFileUpload } from "@/hooks/useDragAndDropFileUpload";
import { useAuth } from "@/contexts/AuthContext";
import OptionCheckbox from "@/components/meesho/OptionCheckbox";
import { triggerBlobDownload } from "@/utils/downloadFile";
import { FEATURES, FeatureKey } from "@/constants/features";
import HeroSection from "@/components/marketplace/HeroSection";
import { Layers, Settings } from "lucide-react";
import PdfDropzone from "@/components/marketplace/PdfDropzone";
import SelectedFilesList from "@/components/marketplace/SelectedFilesList";
import ProcessTriggerButton from "@/components/marketplace/ProcessTriggerButton";
import ProcessingLoader from "@/components/marketplace/ProcessingLoader";
import CompletedPanel from "@/components/marketplace/CompletedPanel";
import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";

const AmazonBelowTheFold = dynamic(() => import('@/components/amazon/AmazonBelowTheFold'), { ssr: true });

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

  const { user } = useAuth();
  const isLoggedIn = !!user;

  const [printSkuId, setPrintSkuId] = useState(true);
  const [sortBySkuQty, setSortBySkuQty] = useState(false);

  const [processState, setProcessState] = useState<"idle" | "processing" | "completed">("idle");
  const [loaderMessage, setLoaderMessage] = useState("");
  const [loaderProgress, setLoaderProgress] = useState(0);
  const [croppedPdfBlob, setCroppedPdfBlob] = useState<Blob | null>(null);
  const [totalLabels, setTotalLabels] = useState(0);
  const [higherQtyTotal, setHigherQtyTotal] = useState(0);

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

      // Amazon PDF splitting & dynamic cropping logic
      const options = { printSkuId, sortBySkuQty };
      const { processAmazonPdf } = await import('@/utils/amazonEngine');
      const { blob, totalLabels: extractedCount, higherQtyTotal: hqTotal } = await processAmazonPdf(files, options, (msg, prog) => {
        setLoaderMessage(msg);
        setLoaderProgress(prog);
      });

      setCroppedPdfBlob(blob);
      setTotalLabels(extractedCount);
      setHigherQtyTotal(hqTotal || 0);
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
      <LazyMotion features={domAnimation}>
      <div className="space-y-12 max-w-4xl mx-auto">

        <HeroSection
          kicker="Amazon Label Tool"
          title="Amazon PDF Label Splitter & Cropper"
          description="Discard invoices and extract shipping labels instantly. Our smart engine dynamically scans the PDF, identifies actual shipping labels, and accurately crops them for thermal printing while discarding tax invoices."
          kickerClassName="bg-amber-100 border border-amber-200 text-amber-800"
        />

        {/* CORE TOOL CONTAINER */}
        <section className="bg-white rounded-3xl border border-slate-200/70 shadow-sm p-6 sm:p-10 relative overflow-hidden">

          <AnimatePresence mode="wait">

            {processState === "idle" && (
              <m.div
                key="idle"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                {/* Advanced Options */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                  <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-2 mb-4">
                    <Settings size={16} className="text-blue-600" />
                    Advanced Processing Options
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <OptionCheckbox
                      label={
                        <div>
                          <div className="font-bold mb-1">Print SKU ID</div>
                          <p className="text-xs opacity-70">Extracts and prints the SKU & Qty dynamically</p>
                        </div>
                      }
                      checked={printSkuId}
                      allowed={true}
                      showLockedBadge={false}
                      onToggle={() => setPrintSkuId(!printSkuId)}
                      onLockedClick={() => { }}
                    />
                    <OptionCheckbox
                      label={
                        <div>
                          <div className="font-bold mb-1">Sort by SKU</div>
                          <p className="text-xs opacity-70">Groups same SKUs</p>
                        </div>
                      }
                      checked={sortBySkuQty}
                      allowed={isLoggedIn}
                      showLockedBadge={true}
                      onToggle={() => setSortBySkuQty(!sortBySkuQty)}
                      onLockedClick={() => toast.error("Premium Feature Locked! Login required.")}
                    />
                  </div>
                </div>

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
              </m.div>
            )}

            {processState === "processing" && (
              <m.div
                key="processing"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <ProcessingLoader message={loaderMessage} progress={loaderProgress} />
              </m.div>
            )}

            {processState === "completed" && (
              <m.div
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
                    ...(higherQtyTotal > 0 ? [{ label: "High QTY Labels", value: String(higherQtyTotal) }] : []),
                  ]}
                  onDownload={handleDownload}
                  onReset={handleReset}
                  downloadLabel="Download Processed PDF"
                  resetLabel="Process New Files"
                />
              </m.div>
            )}

          </AnimatePresence>

          {/* AdSense In-Content Slot (Below Process Area) */}
          <div className="w-full flex justify-center">
            <div id="ad-in-content-amazon-process" className="w-full">

            </div>
          </div>
        </section>

        <AmazonBelowTheFold />

      </div>
      </LazyMotion>
    </PageWithAdsLayout>
  );
}
