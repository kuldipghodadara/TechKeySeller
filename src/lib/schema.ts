/**
 * Centralized JSON-LD Structured Data Schemas for labelprime.in
 * Reference: https://schema.org
 * Validated with: https://search.google.com/test/rich-results
 */

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "labelprime",
  alternateName: ["label prime", "label prime india", "labelprime.in"],
  url: "https://www.labelprime.in",
  description:
    "labelprime (label prime) — Free Meesho & Flipkart label crop tool with courier sorting, SKU filtering, bulk upload, and CSV export. Supports Amazon, Myntra. 7-day free trial.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate:
        "https://www.labelprime.in/search?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
  inLanguage: "en-IN",
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "labelprime",
  alternateName: ["label prime", "label prime india", "TechKeySeller"],
  legalName: "TechKeySeller",
  url: "https://www.labelprime.in",
  logo: {
    "@type": "ImageObject",
    url: "https://www.labelprime.in/logo.png",
    width: 600,
    height: 600,
  },
  description:
    "labelprime (label prime) is an eCommerce shipping label automation software for Indian marketplace sellers on Meesho, Flipkart, Amazon, Myntra.",
  address: {
    "@type": "PostalAddress",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-7623922532",
      contactType: "customer support",
      availableLanguage: ["English", "Hindi", "Gujarati"],
      areaServed: "IN",
    },
    {
      "@type": "ContactPoint",
      email: "techkeyseller@gmail.com",
      contactType: "customer service",
    },
  ],
};

export const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "labelprime — Meesho & Flipkart Label Crop Tool",
  alternateName: ["label prime", "label prime tool", "labelprime app"],
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "E-commerce Label Automation",
  operatingSystem: "Web, Windows",
  url: "https://www.labelprime.in",
  description:
    "labelprime (label prime) — Meesho & Flipkart label crop tool with courier sort, SKU filter, multi-file upload, CSV export. Supports Amazon and Myntra. 100% client-side data privacy.",
  screenshot: "https://www.labelprime.in/og-image.png",
  featureList: [
    "Meesho Label Crop Tool",
    "Flipkart Label Automation",
    "Amazon Shipping Label Cropper",
    "Myntra Label Processing",
    "Courier Company Sorting",
    "SKU Wise Label Sorting",
    "Multi-File Upload",
    "Excel CSV Report Export",
    "High Quantity Bracket",
    "24 Sorting Categories",
    "100% Client-Side Data Privacy",
    "Bulk Label Download",
    "Blank Page Removal",
    "PDF Bookmark Addition",
  ],
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
    description: "7-day free trial",
    availability: "https://schema.org/InStock",
  },
  publisher: {
    "@type": "Organization",
    name: "labelprime",
    alternateName: "label prime",
    url: "https://www.labelprime.in",
  },
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the Meesho label crop tool?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Meesho label crop tool by labelprime automatically crops Meesho shipping label PDFs into A6 print-ready sizes. It sorts labels by courier company, SKU, and supports bulk multi-file uploads with 100% client-side data privacy.",
      },
    },
    {
      "@type": "Question",
      name: "How do I crop Flipkart shipping labels?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Upload your Flipkart label PDF to labelprime, select courier sort or SKU filter, and download cropped labels instantly. It also processes IMEI orders and bulk quality checks.",
      },
    },
    {
      "@type": "Question",
      name: "Does labelprime support Amazon label automation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. labelprime's Amazon label tool adds MSKU, Order ID, and product names on labels, separates gift labels, and supports custom box settings for bulk sellers.",
      },
    },
    {
      "@type": "Question",
      name: "Is labelprime free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "labelprime offers a 7-day free trial for all marketplace tools including Meesho, Flipkart, Amazon, and Myntra. No credit card required.",
      },
    },
    {
      "@type": "Question",
      name: "What is courier sort in the Meesho label tool?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Courier sort automatically groups and sorts your Meesho shipping labels by delivery courier company (e.g., Delhivery, Ecom Express, XpressBees). This makes handover to courier partners faster and reduces packing errors.",
      },
    },
    {
      "@type": "Question",
      name: "Is my order data safe with labelprime?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. labelprime performs 100% client-side PDF processing using WebAssembly. Your shipping label data never leaves your computer and is never uploaded to any external server.",
      },
    },
    {
      "@type": "Question",
      name: "Can I process multiple Meesho label files at once?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. labelprime supports multi-file upload so you can process multiple Meesho, Flipkart or Amazon label PDFs in a single batch.",
      },
    },
    {
      "@type": "Question",
      name: "What is SKU sort in the label crop tool?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SKU sort groups your shipping labels by product SKU code. This lets you pack all units of the same product together before dispatching, dramatically reducing packing errors.",
      },
    },
    {
      "@type": "Question",
      name: "Does labelprime store or share my PDF files?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely not. labelprime is built on privacy-first technology. All file processing happens entirely inside your browser (client-side). No PDF files, customer details, or shipping labels are ever sent to, stored, or shared with our servers.",
      },
    },
    {
      "@type": "Question",
      name: "Which browsers are supported by labelprime?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "labelprime is optimized for modern web browsers including Google Chrome, Mozilla Firefox, Microsoft Edge, and Safari on desktop operating systems (Windows, macOS, Linux).",
      },
    },
    {
      "@type": "Question",
      name: "Can I run labelprime on my mobile phone?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "While the website is mobile-responsive, the intensive PDF processing tools are designed primarily for desktop use where heavy file operations (like merging hundreds of labels) perform best.",
      },
    },
    {
      "@type": "Question",
      name: "What is Zone Sorting?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Zone sorting organizes your shipping labels based on destination delivery zones (e.g., North, South, East, West, or specific state codes). This helps in optimizing warehouse dispatch and sorting bags for faster logistics.",
      },
    },
    {
      "@type": "Question",
      name: "Why is my PDF file failing to upload?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ensure your PDF file is not password-protected or corrupted. Also, check that you are uploading the original label format generated directly from the marketplace portal.",
      },
    },
    {
      "@type": "Question",
      name: "How many pages can I process at once?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "labelprime can handle hundreds of pages simultaneously thanks to its optimized WebAssembly core. Processing speed depends entirely on your local computer's processing power and RAM.",
      },
    },
    {
      "@type": "Question",
      name: "How do I export my sorted labels to Excel CSV?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "After processing your labels, a 'Download Report' button will appear. Clicking this generates a comprehensive CSV file detailing tracking numbers, SKUs, and couriers, which can be opened in Microsoft Excel or Google Sheets.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to install any software on my computer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No installation is required. labelprime is a 100% web-based SaaS tool. You simply log in through your browser and start processing labels instantly.",
      },
    },
    {
      "@type": "Question",
      name: "Are the generated labels compatible with thermal printers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, labelprime crops your standard A4 marketplace labels into perfectly sized A6 (4x6 inch) formats, which are the industry standard for thermal barcode printers.",
      },
    },
    {
      "@type": "Question",
      name: "Does labelprime remove blank pages from shipping PDFs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, our smart algorithm automatically detects and eliminates blank pages or irrelevant instruction pages to save your thermal paper and time.",
      },
    },
    {
      "@type": "Question",
      name: "Do you support Myntra label cropping?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, Myntra label cropping and sorting capabilities are supported within our comprehensive toolkit.",
      },
    },
    {
      "@type": "Question",
      name: "What happens when my 7-day free trial ends?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Once your trial ends, you will need to subscribe to one of our premium plans to continue processing labels. Your account and settings will remain intact.",
      },
    },
    {
      "@type": "Question",
      name: "How secure is the payment process?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "All payments are processed securely through industry-leading payment gateways (like Razorpay). We do not store your credit card or bank details on our servers.",
      },
    },
    {
      "@type": "Question",
      name: "I lost my downloaded labels, can you retrieve them?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Because of our strict zero-data-retention policy and client-side processing, we do not have access to your processed files. You will need to re-upload the original file to process it again.",
      },
    },
    {
      "@type": "Question",
      name: "How do I reset my password?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can click on the 'Forgot Password' link on the login page. An email with a secure reset link will be sent to your registered email address.",
      },
    },
    {
      "@type": "Question",
      name: "How to fix blurry shipping labels?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Blurry labels are usually caused by downloading low-quality PDFs from the marketplace or printer settings. Ensure you download the original quality PDF and clean your thermal printer head.",
      },
    },
    {
      "@type": "Question",
      name: "What is your refund policy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We offer refunds if you experience technical issues where our PDF processor fails and our support team cannot resolve the problem within 5 business days. We do not offer refunds for buyer's remorse, as we offer a 7-day free trial to test the software fully.",
      },
    },
    {
      "@type": "Question",
      name: "Does labelprime work offline?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "While all PDF processing happens locally on your device via WebAssembly, you still need an active internet connection to load the labelprime application and verify your active subscription plan.",
      },
    },
    {
      "@type": "Question",
      name: "What is the maximum file size I can upload?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Thanks to our local WASM processing engine, there are no strict file size limits imposed by a server. However, extremely large PDFs (over 100MB) may cause your web browser to run out of memory. We recommend processing batches of up to 500 pages at a time.",
      },
    },
    {
      "@type": "Question",
      name: "Does labelprime work on Apple Mac computers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! Because labelprime runs directly in your web browser, it is fully compatible with macOS, Windows, and Linux. No dedicated Mac software download is required.",
      },
    },
    {
      "@type": "Question",
      name: "How are my billing details secured?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We use Razorpay and Stripe as our PCI-compliant payment gateways. Your credit card or UPI details are processed directly by these secure gateways and are never stored on labelprime's servers.",
      },
    },
    {
      "@type": "Question",
      name: "Does labelprime track my processing analytics?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We only track anonymous performance metrics (like how fast a file processed) to improve our software. We never track the contents of your labels, tracking numbers, or customer names.",
      },
    }
  ],
};

export const articleSchema = (article: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  image: string;
  authorName: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: article.title,
  description: article.description,
  image: article.image,
  author: {
    "@type": "Organization",
    name: article.authorName,
  },
  publisher: {
    "@type": "Organization",
    name: "labelprime",
    logo: {
      "@type": "ImageObject",
      url: "https://www.labelprime.in/logo.png",
    },
  },
  datePublished: article.datePublished,
  dateModified: article.dateModified,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": article.url,
  },
});

/** Per-page schemas */

export function getBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
