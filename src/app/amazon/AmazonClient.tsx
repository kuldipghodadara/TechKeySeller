"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";
import { useFeatureAccess } from "@/hooks/useFeatureAccess";
import { useDragAndDropFileUpload } from "@/hooks/useDragAndDropFileUpload";
import { useAuth } from "@/contexts/AuthContext";
import OptionCheckbox from "@/components/meesho/OptionCheckbox";
import { triggerBlobDownload } from "@/utils/downloadFile";
import { processAmazonPdf } from "@/utils/amazonEngine";
import { FEATURES, FeatureKey } from "@/constants/features";
import HeroSection from "@/components/marketplace/HeroSection";
import { Layers, Settings } from "lucide-react";
import ProcessFlowSteps from "@/components/marketplace/ProcessFlowSteps";
import PdfDropzone from "@/components/marketplace/PdfDropzone";
import SelectedFilesList from "@/components/marketplace/SelectedFilesList";
import ProcessTriggerButton from "@/components/marketplace/ProcessTriggerButton";
import ProcessingLoader from "@/components/marketplace/ProcessingLoader";
import CompletedPanel from "@/components/marketplace/CompletedPanel";
import FeatureGrid from "@/components/marketplace/FeatureGrid";
import PageWithAdsLayout from "@/components/layout/PageWithAdsLayout";
import FAQItem from "@/components/FAQItem";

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
      <div className="space-y-12 max-w-4xl mx-auto">

        <HeroSection
          kicker="Amazon Label Tool"
          title="Amazon PDF Label Splitter & Cropper"
          description="Discard invoices and extract shipping labels instantly. Our smart engine dynamically scans the PDF, identifies actual shipping labels, and accurately crops them for thermal printing while discarding tax invoices."
          kickerClassName="bg-amber-100 border border-amber-200 text-amber-600"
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
                {/* Advanced Options */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                  <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-2 mb-4">
                    <Settings size={16} className="text-blue-600" />
                    Advanced Processing Options
                  </h4>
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
                    ...(higherQtyTotal > 0 ? [{ label: "High QTY Labels", value: String(higherQtyTotal) }] : []),
                  ]}
                  onDownload={handleDownload}
                  onReset={handleReset}
                  downloadLabel="Download Processed PDF"
                  resetLabel="Process New Files"
                />
              </motion.div>
            )}

          </AnimatePresence>

          {/* AdSense In-Content Slot (Below Process Area) */}
          <div className="w-full flex justify-center">
            <div id="ad-in-content-amazon-process" className="w-full">

            </div>
          </div>
        </section>

        <div className="mt-8">
          <ProcessFlowSteps
            steps={[
              { title: "Remove Invoices", description: "Upload multi-order PDFs. We automatically keep only the shipping labels and discard the invoice pages." },
              { title: "Download Labels", description: "Get clean, print-ready shipping labels merged into one document. Ready to stick on thermal tags.", badgeClassName: "bg-amber-100 text-amber-600" },
            ]}
          />
        </div>

        <FeatureGrid
          features={FEATURE_ITEMS}
          onFeatureClick={(item) => {
            if (checkAccess(item.feature)) {
              toast.success(`${item.title} logic will be executed here!`);
            }
          }}
        />



        {/* SEO & CONTENT SECTION (AdSense Compliance) */}
        <section className="space-y-12 max-w-5xl mx-auto px-4 text-slate-700 py-12 border-t border-slate-200">

          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold text-slate-900">Amazon Label Splitting: Remove Invoices Automatically</h2>
            <p className="leading-relaxed text-lg">
              Welcome to the ultimate solution for Amazon shipping label automation. As an Amazon seller participating in Seller Flex, FBA (Fulfillment by Amazon), or Amazon Easy Ship, you understand the daily struggle of logistics management. The standard shipping documents provided by the Amazon Seller Central dashboard bundle the critical shipping label (AWB) and the customer's tax invoice into a single, multi-page PDF document. Typically, the AWB is situated on the first page, the tax invoice on the second, the next AWB on the third, and so forth. While this is fine for a handful of orders, printing these mixed documents in bulk on a standard thermal printer results in operational chaos, wasted thermal paper, and massive delays. The <strong>labelprime Amazon Label Tool</strong> solves this instantly by separating the labels from the invoices with clinical precision.
            </p>
            <p className="leading-relaxed text-lg">
              Our powerful, bespoke client-side extraction engine identifies the structural layout of Amazon's bulk PDFs instantly. With a single click, it strips away every even page (the tax invoices), leaving you with a pristine, perfectly formatted PDF consisting solely of shipping labels ready for your 4x6 thermal printer. Best of all, because the processing runs natively in your web browser using cutting-edge WebAssembly, your buyer's sensitive contact information remains completely secure on your own machine.
            </p>
          </div>

          <div className="space-y-6 mt-12">
            <h3 className="text-2xl font-bold text-slate-800 border-b pb-2">The Critical Workflow Problem for Amazon Sellers</h3>
            <p className="leading-relaxed">
              Amazon sellers face a unique logistical challenge when dispatching orders. The default PDF generated by Amazon is designed for standard A4 desktop printers, not industrial warehouse thermal printers. This fundamental mismatch creates several bottlenecks:
            </p>
            <ul className="list-disc pl-6 space-y-4 leading-relaxed mt-4">
              <li>
                <strong>Thermal Printer Incompatibility:</strong> Industrial and commercial thermal printers (like TVS, TSC, or Zebra) are designed for continuous sticker rolls, typically in a 4x6 inch (A6) size. Sending a mixed A4-sized PDF containing both labels and full-page invoices to a 4x6 printer causes massive paper jams, misalignment, and illegible barcodes.
              </li>
              <li>
                <strong>The Manual Deletion Nightmare:</strong> Sellers without access to automated tools are forced to open PDFs in a viewer (like Adobe Acrobat), manually select and delete the even pages one by one, and re-save the document. If you process 500 orders a day, this means manually deleting 500 pages. This is highly tedious, prone to human error, and wastes hours of valuable time.
              </li>
              <li>
                <strong>Severe Data Privacy Concerns:</strong> Many sellers resort to using free online "PDF splitter" websites. Uploading Amazon invoices—which contain legally protected personally identifiable information (PII) like customer names, delivery addresses, and phone numbers—to random online servers is a massive violation of strict data protection policies and Amazon's terms of service.
              </li>
              <li>
                <strong>Increased Packaging Errors:</strong> When labels and invoices are printed together on standard A4 paper, warehouse staff have to manually cut the paper, match the label to the invoice, and tape it to the box. This manual matching process is the leading cause of "wrong item shipped" complaints on Amazon.
              </li>
            </ul>
          </div>

          <div className="space-y-6 mt-12">
            <h3 className="text-2xl font-bold text-slate-800 border-b pb-2">Key Advantages of LabelPrime for Amazon Logistics</h3>
            <p className="leading-relaxed">
              We designed LabelPrime to act as a seamless, high-speed bridge between your Amazon Seller Central dashboard and your physical warehouse packing floor. By utilizing our tool, you are not just cropping a PDF; you are upgrading your entire dispatch infrastructure.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                </div>
                <h4 className="font-bold text-slate-900 text-lg mb-2">Automated Page Extraction</h4>
                <p className="text-slate-600 leading-relaxed">Upload a combined PDF, and our algorithm dynamically analyzes every page to detect its content. It accurately distinguishes between shipping labels and multi-page invoices, ensuring only the labels you need to stick on the outside of the box are perfectly sized for thermal printing.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"></path></svg>
                </div>
                <h4 className="font-bold text-slate-900 text-lg mb-2">Infinite Bulk Processing</h4>
                <p className="text-slate-600 leading-relaxed">Drag and drop multiple Amazon PDFs into the tool at once. We will extract the labels from all of them and stitch them together into one master, continuous file for easy, uninterrupted bulk printing.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                </div>
                <h4 className="font-bold text-slate-900 text-lg mb-2">Instant Offline Speed</h4>
                <p className="text-slate-600 leading-relaxed">Since no files are being uploaded to the internet, processing a massive 50MB PDF takes exactly as long as your device's CPU takes to read it—usually under three seconds.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path></svg>
                </div>
                <h4 className="font-bold text-slate-900 text-lg mb-2">Lossless Barcode Resolution</h4>
                <p className="text-slate-600 leading-relaxed">Our extraction engine does not rasterize or compress the PDF into low-quality images. It preserves the original vector barcodes natively, ensuring they scan flawlessly at the Amazon logistics pickup hub.</p>
              </div>
            </div>
          </div>

          {/* AdSense In-Content Slot 2 */}
          <div className="w-full flex justify-center">
            <div id="ad-in-content-amazon-2" className="w-full">

            </div>
          </div>

          <div className="space-y-6 mt-12 bg-slate-50 p-8 rounded-3xl border border-slate-200">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">How to Process Amazon Shipping Labels: A Step-by-Step Guide</h3>
            <ol className="list-decimal pl-6 space-y-6">
              <li className="leading-relaxed">
                <strong>Download from Seller Central:</strong> Log into your Amazon Seller Central dashboard. Navigate to Manage Orders, select the orders you wish to fulfill, and click 'Print Packing Slips and More'. Save the generated PDF file to your local computer.
              </li>
              <li className="leading-relaxed">
                <strong>Upload to LabelPrime:</strong> Open the Amazon tool on LabelPrime. Drag and drop the PDF you just downloaded from Amazon into the upload dropzone. You can add multiple PDF files if you generated them in batches.
              </li>
              <li className="leading-relaxed">
                <strong>Initiate Extraction:</strong> Click the 'Process Amazon Labels' button. Our local WebAssembly engine will instantly analyze the document, detect the tax invoices, and strip them away. The remaining shipping labels will be dynamically cropped perfectly around their contents.
              </li>
              <li className="leading-relaxed">
                <strong>Download & Print:</strong> Once processing is complete (usually in less than 2 seconds), click the download button. Open the new file, set your printer to 4x6 dimensions, and click print. The result is a perfect stack of thermal shipping labels ready for your packages.
              </li>
            </ol>
          </div>

          <div className="space-y-8 mt-12">
            <h3 className="text-2xl font-bold text-slate-800 border-b pb-2">Frequently Asked Questions (Amazon Extractor)</h3>

            <div className="space-y-4 max-w-4xl mx-auto">
              <FAQItem
                question="What if my Amazon PDF has a different page layout?"
                answer="Our dynamic engine doesn't rely on strict page orders (like odd/even). It actually scans the text and components of each page to identify whether it is an invoice or a label. If Amazon updates their core layout globally, our engineering team actively monitors these changes and deploys a coordinated update within 24 hours to ensure seamless operation."
              />
              <FAQItem
                question="Is this safe for Amazon Easy Ship and FBA?"
                answer="Yes, it works perfectly for both Amazon Easy Ship and Seller Flex/FBA label formats. The tool strictly identifies and extracts the AWB barcode page so you can print it efficiently on your thermal hardware without risking compliance issues."
              />
              <FAQItem
                question="Do I need to install any heavy software?"
                answer="Absolutely not. LabelPrime is a 100% web-based SaaS application. As long as you have a modern web browser (Google Chrome, Mozilla Firefox, Apple Safari, or Microsoft Edge), the tool will execute natively on any operating system, including Windows, macOS, and Linux."
              />
              <FAQItem
                question="What happens to the discarded invoice pages?"
                answer="They are permanently discarded from the output file that LabelPrime generates. If you still need the invoices for your GST filing or accounting records, you simply refer back to the original PDF file you downloaded from Amazon."
              />
              <FAQItem
                question="Are my buyer's details secure?"
                answer="Yes. Traditional PDF websites upload your files to their servers. LabelPrime uses client-side processing. The PDF is analyzed inside your browser's memory and is never uploaded anywhere. It is mathematically impossible for us to read your customer data."
              />
              <FAQItem
                question="Can I process thousands of labels at once?"
                answer="Yes. Because the processing uses your local device's CPU and RAM, there are no artificial limits imposed by a server. As long as your computer has enough RAM, you can process thousands of pages simultaneously."
              />
            </div>
          </div>
        </section>

      </div>
    </PageWithAdsLayout>
  );
}
