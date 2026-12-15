export const platforms = [
  {
    id: "meesho",
    name: "Meesho",
    desktopName: "Meesho Desktop",
    logoSrc: "/Meesho_Logo_Full.png",
    downloadUrl: "https://drive.google.com/file/d/17foluR-AK_gOy_Jkg_eJvkh4R5-teq6m/view?usp=sharing",
    isDownloadActive: true,
    isReadMoreActive: true,
    route: "/meesho/read-more",

    colors: {
      border: "border-t-4 border-t-pink-600",
      gradient: "from-pink-500 to-rose-500",
      shadow: "shadow-pink-500/20",
      text: "text-pink-600",
      bgLight: "bg-pink-50"
    },

    homeBullets: [
      { text: "Free start.", type: "trial" },
      { text: "Remove Blank Page From PDF.", type: "blank" },
      { text: "SKU Wise labels.", type: "sku" },
      { text: "Multi File Process.", type: "multifile" },
      { text: "Courier Company Wise.", type: "courier" },
      { text: "Add Bookmark On Pdf.", type: "bookmark" },
      { text: "Get Order & AWS File(.CSV).", type: "aws" },
      { text: "Get Summary File(.CSV).", type: "csv" },
      { text: "100% data privacy.", type: "privacy" },
      { text: "Single PC Support.", type: "support" }
    ],

    pricingTiers: [
      "500 Rs - Unlimited (1 Month)",
      "1450 Rs - Unlimited (3 Month)",
      "2800 Rs - Unlimited (6 Month)",
      "5500 Rs - Unlimited (12 Month)"
    ],

    downloadDescription: "Process and crop your shipping labels locally with zero internet dependency.",
    downloadButtonText: "Download Client",
  },
  {
    id: "flipkart",
    name: "Flipkart",
    desktopName: "Flipkart Desktop",
    logoSrc: "/flipkart.png",
    downloadUrl: "YOUR_FLIPKART_DOWNLOAD_URL_HERE",
    isDownloadActive: false,
    isReadMoreActive: true,
    route: "/flipkart/read-more",

    colors: {
      border: "border-t-4 border-t-blue-500",
      gradient: "from-blue-500 to-indigo-500",
      shadow: "shadow-blue-500/20",
      text: "text-blue-500",
      bgLight: "bg-blue-50"
    },

    homeBullets: [
      { text: "Free start.", type: "trial" },
      { text: "Bulk Order Process.", type: "process" },
      { text: "Process IMEI Orders.", type: "imei" },
      { text: "SKU Wise labels.", type: "sku" },
      { text: "Courier Company Wise.", type: "courier" },
      { text: "Bulk Inward Quality.", type: "inward" },
      { text: "Bulk Lost Quality.", type: "lost" },
      { text: "Courier Company Wise.", type: "courier" },
      { text: "100% data privacy.", type: "privacy" },
      { text: "Multi PC Support.", type: "support" }
    ],

    pricingTiers: [
      "200 Rs - 1000 order (20 Paise/Order)",
      "1900 Rs - 10000 order (19 Paise/Order)",
      "8500 Rs - 50000 order (17 Paise/Order)",
      "15000 Rs - 100000 order (15 Paise/Order)"
    ],

    downloadDescription: "Get the lightweight desktop app to instantly format invoices to thermal tags.",
    downloadButtonText: "Download Client",
  },
  {
    id: "amazon",
    name: "Amazon Flex",
    desktopName: "Amazon Desktop",
    logoSrc: "/amazon.png",
    downloadUrl: "YOUR_AMAZON_DOWNLOAD_URL_HERE",
    isDownloadActive: false,
    isReadMoreActive: true,
    route: "/amazon/read-more",

    colors: {
      border: "border-t-4 border-t-amber-500",
      gradient: "from-amber-400 to-orange-500",
      shadow: "shadow-orange-500/20",
      text: "text-amber-500",
      bgLight: "bg-amber-50"
    },

    homeBullets: [
      { text: "Free start.", type: "trial" },
      { text: "Bulk Order Process.", type: "process" },
      { text: "MSKU On labels.", type: "msku" },
      { text: "Order ID On labels.", type: "orderid" },
      { text: "Product Full Name On labels.", type: "fullname" },
      { text: "SKU Wise labels.", type: "sku" },
      { text: "Separate Gift labels.", type: "gift" },
      { text: "Custom Box Setting.", type: "box" },
      { text: "100% data privacy.", type: "privacy" },
      { text: "Multi PC Support.", type: "support" }
    ],

    pricingTiers: [
      "200 Rs - 1000 order (20 Paise/Order)",
      "1500 Rs - 10005 order (15 Paise/Order)",
      "3000 Rs - 25000 order (12 Paise/Order)",
      "5000 Rs - 50000 order (10 Paise/Order)"
    ],

    downloadDescription: "Split multi-order PDFs, discard tax invoices, and keep only shipping labels.",
    downloadButtonText: "Download Client",
  },
  {
    id: "myntra",
    name: "Myntra",
    desktopName: "Myntra Desktop",
    logoSrc: "/myntra.png",
    downloadUrl: "YOUR_MYNTRA_DOWNLOAD_URL_HERE",
    isDownloadActive: false,
    isReadMoreActive: true,
    route: "/myntra/read-more",

    colors: {
      border: "border-t-4 border-t-pink-500",
      gradient: "from-fuchsia-500 to-pink-600",
      shadow: "shadow-fuchsia-500/20",
      text: "text-pink-500",
      bgLight: "bg-pink-50"
    },

    homeBullets: [
      { text: "Free start.", type: "trial" },
      { text: "Bulk Order Process.", type: "process" },
      { text: "SKU On labels.", type: "sku" },
      { text: "Split Multi Order.", type: "split" },
      { text: "Process Selected Orders Only.", type: "selected" },
      { text: "SKU Wise labels.", type: "sku" },
      { text: "Get Summary File(.CSV).", type: "csv" },
      { text: "Custom Box Setting.", type: "box" },
      { text: "100% data privacy.", type: "privacy" },
      { text: "Multi PC Support.", type: "support" }
    ],

    pricingTiers: [
      "200 Rs - 1000 order (20 Paise/Order)",
      "1800 Rs - 10000 order (18 Paise/Order)",
      "3750 Rs - 25000 order (15 Paise/Order)",
      "6000 Rs - 50000 order (12 Paise/Order)"
    ],

    downloadDescription: "Automate your order handling with our desktop client designed for high-volume.",
    downloadButtonText: "Download Client",
  },
  {
    id: "dropxcel",
    name: "Dropxcel",
    desktopName: "Dropxcel Desktop",
    logoSrc: "/dropxcel.png",
    downloadUrl: "https://drive.usercontent.google.com/download?id=1PSolY2YQ1EzbvpE60B-9FLe9Yt_sGi03&export=download",
    isDownloadActive: true,
    isReadMoreActive: true,
    route: "/dropxcel/read-more",

    colors: {
      border: "border-t-4 border-t-indigo-600",
      gradient: "from-blue-600 to-indigo-600",
      shadow: "shadow-indigo-500/20",
      text: "text-indigo-600",
      bgLight: "bg-indigo-50"
    },

    homeBullets: [
      { text: "Free start.", type: "trial" },
      { text: "Generate Folder SKU.", type: "sku" },
      { text: "Image Link Excel.", type: "excel" },
      { text: "Simple Process.", type: "process" },
      { text: "Select Folder to Download.", type: "folder" },
      { text: "Add Logo Image.", type: "logo" },
      { text: "100% data privacy.", type: "privacy" },
      { text: "Single PC Support.", type: "support" }
    ],

    pricingTiers: [
      "500 Rs - Unlimited (1 Month)",
      "1450 Rs - Unlimited (3 Month)",
      "2800 Rs - Unlimited (6 Month)",
      "5500 Rs - Unlimited (12 Month)"
    ],

    downloadDescription: "Desktop app to seamlessly generate folder SKUs and image link Excel files.",
    downloadButtonText: "Download Client",
  }
];
