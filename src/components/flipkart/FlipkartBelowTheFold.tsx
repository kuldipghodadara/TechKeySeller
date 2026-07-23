"use client";

import FAQItem from "@/components/FAQItem";
import { toast } from "sonner";
import { Crop, Layers, FileText } from "lucide-react";
import { useFeatureAccess } from "@/hooks/useFeatureAccess";
import { FeatureKey } from "@/constants/features";

export default function FlipkartBelowTheFold() {
  const { checkAccess } = useFeatureAccess();

  return (
    <>
      {/* 2. PROCESS FLOW */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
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

      {/* NEW SECTION: "our new features we build great." */}
      <section className="space-y-10 pt-8 border-t border-slate-100 mt-12">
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

      {/* AdSense In-Content Slot 1 */}
      <div className="w-full flex justify-center">
        <div id="ad-in-content-flipkart-1" className="w-full">
          
        </div>
      </div>

      {/* SEO & CONTENT SECTION */}
      <section className="space-y-12 max-w-5xl mx-auto px-4 text-slate-700 py-12 border-t border-slate-200">
        
        <div className="space-y-6">
          <h2 className="text-3xl font-extrabold text-slate-900">Flipkart Label Crop Tool: Automate Your Dispatch Logistics</h2>
          <p className="leading-relaxed text-lg">
            Managing an eCommerce business on Flipkart requires immense dedication, precision, and speed, especially when dealing with high-volume sales during major promotional events like the Big Billion Days. One of the most time-consuming and error-prone administrative tasks for a Flipkart seller is processing shipping labels. Downloading bulk A4 PDF sheets, manually cropping each label to fit a 4x6 thermal printer, and then attempting to match labels to corresponding physical products in the warehouse is highly inefficient. The <strong>labelprime Flipkart Label Crop Tool</strong> is designed from the ground up to completely automate this workflow, converting chaos into streamlined, error-free logistics in mere seconds.
          </p>
          <p className="leading-relaxed text-lg">
            By utilizing cutting-edge WebAssembly technology, labelprime operates entirely and natively within your web browser. This means that your sensitive customer data, shipping addresses, and order details never leave your local computer. You experience the raw processing speed of a native desktop application with the universal accessibility of a cloud-based SaaS platform, all while ensuring absolute, 100% data privacy.
          </p>
        </div>

        <div className="space-y-6 mt-12">
          <h3 className="text-2xl font-bold text-slate-800 border-b pb-2">The Logistical Nightmares We Solve for Flipkart Sellers</h3>
          <p className="leading-relaxed">
            Standard marketplace PDF outputs are optimized for regular A4 office printers. Attempting to use these documents in a high-speed warehouse environment leads to critical bottlenecks:
          </p>
          <ul className="list-disc pl-6 space-y-4 leading-relaxed mt-4">
            <li>
              <strong>Wasted Thermal Paper and Jams:</strong> Flipkart standard PDFs often include vast amounts of empty white space, irrelevant instruction sheets, or multiple small invoices crammed onto a single page. These layouts do not fit perfectly on standard 4x4 or 4x6 thermal sticker rolls, leading to paper jams, wasted rolls, and microscopic barcodes that fail scanning at logistics hubs.
            </li>
            <li>
              <strong>The Manual Sorting Nightmare:</strong> When you generate and download a batch of 500 orders from the Flipkart Seller Portal, they are usually output in a completely random sequence. Picking the right item for the right label sequentially requires a picker to walk back and forth across the entire warehouse hundreds of times. This disjointed movement leads to mismatched packages and devastatingly high return rates due to incorrect item dispatch.
            </li>
            <li>
              <strong>Dangerously Slow Processing Speeds:</strong> Uploading heavy, 100-page PDF files to generic, remote "PDF cropper" servers takes minutes and consumes massive internet bandwidth. If the server crashes, you have to start over. Our client-side WASM engine processes 1,000 pages almost instantaneously because the file never leaves your machine.
            </li>
            <li>
              <strong>IMEI and Serial Number Complexity:</strong> Handling electronics and mobile phones requires strict IMEI and serial number tracking. A generic cropper might accidentally cut off critical identifying information. labelprime is calibrated specifically for Flipkart's exact coordinates, ensuring every barcode remains pristine.
            </li>
          </ul>
        </div>

        <div className="space-y-6 mt-12">
          <h3 className="text-2xl font-bold text-slate-800 border-b pb-2">Key Features & Deep-Dive Benefits</h3>
          <p className="leading-relaxed">
            Our tool transcends simple PDF cropping; it serves as a comprehensive, lightweight warehouse management utility designed specifically for the Indian eCommerce ecosystem.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                <Crop size={24} />
              </div>
              <h4 className="font-bold text-slate-900 text-lg mb-2">Precision Automated Cropping</h4>
              <p className="text-slate-600 leading-relaxed">The engine automatically detects the bounding boxes of the Flipkart shipping label and crops away unnecessary margins, resizing it perfectly for thermal printers without losing a single pixel of barcode resolution.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                <Layers size={24} />
              </div>
              <h4 className="font-bold text-slate-900 text-lg mb-2">Advanced SKU-Wise Sorting</h4>
              <p className="text-slate-600 leading-relaxed">We parse the embedded text within the PDF to group identical SKU (Stock Keeping Unit) codes together. This revolutionary feature allows your packers to pick 50 units of the same exact item from the shelf and pack them consecutively, saving hours of manual labor.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg>
              </div>
              <h4 className="font-bold text-slate-900 text-lg mb-2">Courier Partner Segregation</h4>
              <p className="text-slate-600 leading-relaxed">The tool sorts output labels based on the assigned logistics partner (e.g., Ecom Express, Delhivery, Ekart Logistics). When a specific courier truck arrives at your facility, their specific packages are already grouped in a single designated bag.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-4">
                <FileText size={24} />
              </div>
              <h4 className="font-bold text-slate-900 text-lg mb-2">Dynamic Excel CSV Export</h4>
              <p className="text-slate-600 leading-relaxed">Simultaneously generates a detailed summary report of all processed AWB numbers, order IDs, and SKUs. This allows your accounting team to easily reconcile shipped packages with your backend ERP software.</p>
            </div>
          </div>
        </div>

        {/* AdSense In-Content Slot 2 */}
        <div className="w-full flex justify-center">
          <div id="ad-in-content-flipkart-2" className="w-full">
            
          </div>
        </div>

        <div className="space-y-6 mt-12 bg-slate-50 p-8 rounded-3xl border border-slate-200">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">How to Process Flipkart Shipping Labels: A Step-by-Step Guide</h3>
          <ol className="list-decimal pl-6 space-y-6">
            <li className="leading-relaxed">
              <strong>Download from Flipkart Seller Hub:</strong> Log into your Flipkart Seller dashboard. Navigate to your active orders, select the items ready for dispatch, and click 'Download Labels'. Save the resulting PDF file to your local machine.
            </li>
            <li className="leading-relaxed">
              <strong>Upload to LabelPrime:</strong> Open the Flipkart Tool page on LabelPrime. Drag and drop the downloaded PDF into the designated upload zone. You can select multiple PDFs if you generated several batches.
            </li>
            <li className="leading-relaxed">
              <strong>Select Sorting Mode:</strong> Choose your preferred sorting algorithm. For maximum warehouse efficiency, we recommend the 'SKU → Zone' sorting mode to group identical products together.
            </li>
            <li className="leading-relaxed">
              <strong>Initiate Cropping:</strong> Click the 'Process Flipkart Labels' button. The WebAssembly engine will securely analyze, crop, and sort your documents within seconds directly on your device.
            </li>
            <li className="leading-relaxed">
              <strong>Download & Print:</strong> Once the success screen appears, click 'Download Processed PDF'. Open this new file, ensure your thermal printer settings are configured for 4x6 or 4x4 dimensions, and hit print.
            </li>
          </ol>
        </div>

        <div className="space-y-8 mt-12">
          <h3 className="text-2xl font-bold text-slate-800 border-b pb-2">Frequently Asked Questions (Flipkart Cropper)</h3>
          
          <div className="space-y-4 max-w-4xl mx-auto">
            <FAQItem
              question="Does the tool support Flipkart Smart Fulfillment labels?"
              answer="Yes, LabelPrime is meticulously designed to recognize and accurately crop standard Flipkart fulfillment labels, ensuring all critical tracking barcodes, routing codes, and QR codes remain perfectly visible and scannable."
            />
            <FAQItem
              question="How many Flipkart labels can I process at once?"
              answer="There is no hard limit imposed by our software. Because processing happens locally in your browser via WebAssembly, your only limit is the RAM available on your computer. Users regularly process PDFs with over 1,500 pages seamlessly."
            />
            <FAQItem
              question="Will my customer order data be leaked?"
              answer="Absolutely not. LabelPrime enforces a strict zero-data-retention, zero-upload policy. We do not maintain any cloud servers to receive or store your files. The entire parsing, cropping, and downloading process happens exclusively on your local device's hardware."
            />
            <FAQItem
              question="Can I sort by both SKU and Courier simultaneously?"
              answer="Yes, our advanced multi-layered sorting logic allows you to select priority sorting. For instance, you can configure the system to sort by Courier first, and then within each specific courier batch, sort sequentially by SKU."
            />
            <FAQItem
              question="My barcodes are printing blurry. How do I fix this?"
              answer="LabelPrime retains the original vector quality of the PDFs without rasterizing them into blurry images. If your prints are blurry, check your thermal printer's 'Dithering' or 'Halftone' settings, set darkness to maximum, and clean the thermal printer head with an alcohol wipe."
            />
            <FAQItem
              question="Is this tool free to use?"
              answer="We offer a robust free start granting full access to the Flipkart cropper so you can thoroughly test the sorting algorithms with your actual daily order volume. After the free start, affordable subscription plans are available for high-volume sellers."
            />
          </div>
        </div>
      </section>
    </>
  );
}
