import type { NextConfig } from "next";

const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline' https://pagead2.googlesyndication.com https://partner.googleadservices.com https://adservice.google.com https://www.googletagmanager.com https://va.vercel-scripts.com https://apis.google.com https://www.gstatic.com;
    style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
    img-src 'self' blob: data: https://pagead2.googlesyndication.com https://www.googletagmanager.com;
    font-src 'self' https://fonts.gstatic.com;
    connect-src 'self' https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://*.firebaseio.com https://techkeysellermeesho.vercel.app https://*.vercel.app;
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-src 'self' https://googleads.g.doubleclick.com https://tpc.googlesyndication.com https://www.google.com https://*.firebaseapp.com;
    frame-ancestors 'none';
    upgrade-insecure-requests;
`;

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

  images: {
    formats: ['image/avif', 'image/webp'],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Content-Security-Policy',
            value: cspHeader.replace(/\n/g, ''),
          },
        ],
      },
    ];
  },
};

export default nextConfig;

