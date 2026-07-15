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
  ],
};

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
