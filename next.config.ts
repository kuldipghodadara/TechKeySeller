import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Transpile ESM-only packages so they work in older Chrome builds
  // (Windows 7 ships with Chrome versions that predate native ESM support).
  //
  // ⚠ pdfjs-dist is intentionally NOT listed here. SWC would transform its
  //   private class fields (#isWorkerDisabled, #mainThreadWorkerMessageHandler,
  //   etc.) into WeakMap-based polyfills targeting Chrome 60, which silently
  //   breaks pdfjs's internal state management and causes the worker-init
  //   'Cannot destructure docId' crash. Chrome 109 (Windows 7 max) supports
  //   all pdfjs syntax natively — we only need the runtime polyfills in
  //   pdfParser.ts (Promise.withResolvers, Promise.try, structuredClone).
  transpilePackages: [
    "framer-motion",
    "sonner",
    "lucide-react",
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

