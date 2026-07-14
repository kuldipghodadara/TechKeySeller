import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Transpile ESM-only packages so they work in older Chrome builds
  // (Windows 7 ships with Chrome versions that predate native ESM support).
  // pdfjs-dist 6.x uses modern JS syntax (private class fields, logical
  // assignment operators, etc.) that Chrome ≤ 109 (the last build for Win 7)
  // cannot parse — adding it here makes SWC down-compile it to match
  // the .browserslistrc targets (Chrome ≥ 60), fixing the ChunkLoadError.
  transpilePackages: [
    "framer-motion",
    "sonner",
    "lucide-react",
    "pdfjs-dist",
  ],

  // Next.js 16 defaults to Turbopack. The canvas alias tells Turbopack
  // to substitute the native 'canvas' module (optionally imported by
  // pdfjs-dist) with our empty shim, preventing build errors because
  // we never render PDFs server-side.
  turbopack: {
    resolveAlias: {
      canvas: "./src/utils/emptyModule.js",
    },
  },
};

export default nextConfig;

