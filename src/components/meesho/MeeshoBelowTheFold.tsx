import FAQItem from "@/components/FAQItem";
import { Settings, Upload, Crop, FileText, HelpCircle } from "lucide-react";

export default function MeeshoBelowTheFold() {
  return (
    <>
        {/* Info Section (moved to bottom) */}
        <div className="mt-8 max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2 text-lg">
              <HelpCircle size={20} className="text-blue-500" />
              How it works
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">1</div>
                <p className="text-slate-600 font-medium">Upload multiple Meesho shipping label PDFs at once.</p>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">2</div>
                <p className="text-slate-600 font-medium">Select your advanced sorting options (Courier, SKU, 24-level, and more).</p>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">3</div>
                <p className="text-slate-600 font-medium">Download the cleanly cropped PDFs, images and Excel reports directly to your device.</p>
              </li>
            </ul>
          </div>
        </div>

      {/* AdSense In-Content Slot 1 */}
      <div className="w-full flex justify-center mt-8">
        <div id="ad-in-content-meesho-1" className="w-full">
          
        </div>
      </div>

      {/* SEO & CONTENT SECTION (AdSense Compliance) */}
      <section className="space-y-12 max-w-5xl mx-auto px-4 text-slate-700 py-12 border-t border-slate-200 mt-8">
        
        <div className="space-y-6">
          <h2 className="text-3xl font-extrabold text-slate-900">Meesho Label Crop Tool: Advanced Sorting and Cropping</h2>
          <p className="leading-relaxed text-lg">
            Meesho has rapidly grown into one of the largest and most dynamic e-commerce platforms in India, empowering millions of resellers, direct suppliers, and small businesses to reach a nationwide audience. However, as your order volumes scale from tens to hundreds or even thousands of daily shipments, managing the physical packing and dispatch process becomes exponentially more complex. Downloading hundreds of A4 PDF labels, manually cutting them down to size, and organizing them for various courier partners takes hours of grueling manual labor every single day. The <strong>labelprime Meesho Label Crop Tool</strong> is engineered specifically to eliminate this bottleneck, providing a seamless, automated, and highly secure way to process your daily shipping manifests.
          </p>
          <p className="leading-relaxed text-lg">
            Unlike traditional cloud-based PDF manipulation tools that require you to upload your sensitive customer data to a remote server (which can take a long time, consume massive bandwidth, and pose a severe privacy risk), labelprime runs entirely within your web browser. Powered by advanced WebAssembly (WASM), our tool parses, crops, and sorts your Meesho labels instantly utilizing your own device's processing power. Your data never leaves your computer, ensuring absolute privacy and lightning-fast speeds.
          </p>
        </div>

        <div className="space-y-6 mt-12">
          <h3 className="text-2xl font-bold text-slate-800 border-b pb-2">Why Meesho Sellers Desperately Need Advanced Label Sorting</h3>
          <p className="leading-relaxed">
            The native shipping documents provided by the Meesho supplier panel are functional but not optimized for high-volume warehouse operations. Attempting to dispatch hundreds of orders using raw A4 PDFs leads to several critical pain points:
          </p>
          <ul className="list-disc pl-6 space-y-4 leading-relaxed mt-4">
            <li>
              <strong>Thermal Printer Incompatibility:</strong> Meesho's default PDFs are designed for standard desktop A4 printers. Printing these directly on 4x6 or 4x4 thermal sticker rolls results in microscopic, unreadable text, blurry barcodes, or massive, wasted white margins that consume expensive thermal paper rapidly. We perfectly crop the label bounding box to fit your thermal printer while maintaining crystal-clear vector barcode resolution.
            </li>
            <li>
              <strong>Chaotic Courier Segregation:</strong> Handing over a mixed, unsorted pile of packages to different logistics partners like Ecom Express, Delhivery, XpressBees, and Shadowfax leads to misplaced shipments and severe dispatch delays. Our Courier Sort feature automatically groups labels by the assigned logistics partner, allowing you to hand over a single, pre-sorted and sealed bag to each pickup agent accurately.
            </li>
            <li>
              <strong>Inefficient SKU Level Organization:</strong> For sellers dealing in high-variance categories like apparel, picking 50 red kurtis and packing them all at once is infinitely faster than packing a red kurti, then a blue saree, then another red kurti. Our advanced SKU Sort algorithms group identical items together, drastically reducing the physical distance your packers have to walk and practically eliminating picking errors.
            </li>
            <li>
              <strong>Complex Order Splitting:</strong> When customers order multiple items, Meesho sometimes generates complex, multi-page labels. Our tool can intelligently separate out high-quantity, multi-item orders from single-item orders so you can handle complex bulk packaging on a dedicated, slower assembly line without bottlenecking your fast-moving single orders.
            </li>
          </ul>
        </div>

        <div className="space-y-6 mt-12">
          <h3 className="text-2xl font-bold text-slate-800 border-b pb-2">Deep Dive into Our Premium Processing Options</h3>
          <p className="leading-relaxed">
            LabelPrime provides a comprehensive suite of advanced, enterprise-grade features tailored specifically for the unique nuances and data structures of the Meesho seller panel.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                <Settings size={24} />
              </div>
              <h4 className="font-bold text-slate-900 text-lg mb-2">Advanced Sort Matrix</h4>
              <p className="text-slate-600 leading-relaxed">Don't settle for simple one-dimensional sorting. Create a multi-level, nested sorting logic. For example: First sort by Courier, then within each courier batch, sort sequentially by SKU, and finally by Size. This ensures maximum, unparalleled efficiency on the packing floor.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                <Upload size={24} />
              </div>
              <h4 className="font-bold text-slate-900 text-lg mb-2">Priority Excel Upload</h4>
              <p className="text-slate-600 leading-relaxed">Have urgent orders, VIP customers, or items that are dangerously close to breaching their dispatch SLA? Upload a simple Excel sheet containing priority SKUs. The tool will parse the PDF and algorithmically push these specific orders to the very top of your print queue.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                <Crop size={24} />
              </div>
              <h4 className="font-bold text-slate-900 text-lg mb-2">Invoice Separation</h4>
              <p className="text-slate-600 leading-relaxed">Choose whether to print just the core shipping label, just the detailed tax invoice, or both independently. This is perfect for sellers who prefer to stick the 4x6 shipping label on the outside of the polybag and slip a neatly folded half-page tax invoice inside for compliance.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-4">
                <FileText size={24} />
              </div>
              <h4 className="font-bold text-slate-900 text-lg mb-2">Detailed Excel Manifests</h4>
              <p className="text-slate-600 leading-relaxed">Automatically generate a companion Excel (.xlsx) file summarizing the entire processed batch. It includes AWB tracking numbers, unique order IDs, courier names, and aggregated SKU counts, serving as your digital dispatch manifest for reconciliation.</p>
            </div>
          </div>
        </div>

        {/* AdSense In-Content Slot 2 */}
        <div className="w-full flex justify-center">
          <div id="ad-in-content-meesho-2" className="w-full">
            
          </div>
        </div>

        <div className="space-y-6 mt-12 bg-slate-50 p-8 rounded-3xl border border-slate-200">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Optimizing Your Workflow: A Step-by-Step Guide</h3>
          <ol className="list-decimal pl-6 space-y-6">
            <li className="leading-relaxed">
              <strong>Download in Bulk:</strong> Instead of processing 10 orders at a time throughout the day, wait until a designated cutoff time when you have a large batch (e.g., 500+ orders) in your Meesho dashboard before downloading the master PDF.
            </li>
            <li className="leading-relaxed">
              <strong>Apply Advanced Sorting Logic:</strong> Drag the PDF into LabelPrime. We highly recommend using the Advanced Sort Matrix to group by Courier first, and SKU second. Check the "Crop 4x4" option.
            </li>
            <li className="leading-relaxed">
              <strong>Process and Print:</strong> Click Process. The WebAssembly engine will execute your commands instantly. Download the resulting PDF and print it on your thermal printer.
            </li>
            <li className="leading-relaxed">
              <strong>Print & Pick Strategy:</strong> Because the labels are now perfectly sorted by SKU, your warehouse staff can take the physical stack of labels, walk directly to the bin for SKU A, pick 30 units, pack them efficiently, stick the labels, and place them straight into the designated Courier's dispatch bag.
            </li>
          </ol>
        </div>

        <div className="space-y-8 mt-12">
          <h3 className="text-2xl font-bold text-slate-800 border-b pb-2">Frequently Asked Questions (Meesho Cropper)</h3>
          
          <div className="space-y-4 max-w-4xl mx-auto">
            <FAQItem
              question="How do I get my labels to fit on 4x6 thermal paper?"
              answer="Simply upload your standard Meesho PDF to LabelPrime. Ensure the 'Crop 4x4 (default)' or Auto Crop checkbox is ticked. We will mathematically calculate and remove the white margins and output a PDF perfectly sized and scaled for your thermal printer."
            />
            <FAQItem
              question="Is this tool free to use?"
              answer="Basic PDF cropping features are available during our free start. Advanced enterprise features like complex SKU sorting algorithms, multi-courier sorting, Excel manifest generation, and dynamic Invoice splitting require an active premium subscription to access."
            />
            <FAQItem
              question="What happens if I upload multiple PDF files at once?"
              answer="LabelPrime fully supports bulk queue uploads. If you drag and drop five different Meesho PDF files simultaneously, our tool will seamlessly merge them into memory, apply your selected sorting logic across the entire aggregated batch, and output a single, unified, cleanly cropped PDF."
            />
            <FAQItem
              question="Does processing heavy PDFs slow down my computer?"
              answer="Because we utilize highly optimized WebAssembly client-side processing, it utilizes your local device's CPU and RAM directly rather than relying on a slow internet connection. Most modern standard laptops can parse, sort, and crop a 1,000-page PDF in under 5 seconds without any system freezing."
            />
            <FAQItem
              question="Will my customer data be sold or leaked?"
              answer="No. We employ a strict zero-data-retention, offline-first architecture. We do not have servers to receive, read, or store your PDF files. The entire parsing, cropping, sorting, and downloading pipeline executes exclusively within the isolated sandbox of your local web browser."
            />
            <FAQItem
              question="Can I separate labels that have more than 3 items?"
              answer="Yes, by enabling the 'High Qty Separate' feature, the system will detect orders containing multiple items and extract them into a separate PDF file. This allows you to handle these complex orders carefully without slowing down your primary packing line."
            />
          </div>
        </div>
      </section>
    </>
  );
}
