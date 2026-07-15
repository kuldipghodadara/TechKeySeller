/**
 * pdf.worker.polyfill.mjs
 *
 * Polyfill wrapper for the pdfjs-dist Web Worker (Chrome < 130 / Windows 7).
 *
 * ─── WHY DYNAMIC IMPORT ────────────────────────────────────────────────────
 * ES module `import` statements are HOISTED — they are evaluated BEFORE any
 * other code in the module, regardless of where they appear in the file.
 * The previous version of this file used:
 *
 *     import './pdf.worker.min.mjs';   ← WRONG: runs before polyfills
 *
 * which meant the pdfjs worker code ran before the polyfills were defined,
 * causing `Promise.try is not a function` inside the worker thread.
 *
 * `await import(...)` is NOT hoisted — it runs exactly where it appears,
 * so polyfills are fully applied before the pdfjs worker module loads.
 * Top-level await in module workers is supported in Chrome 89+.
 * ───────────────────────────────────────────────────────────────────────────
 */

// ── Promise.withResolvers — Chrome 119+ ──────────────────────────────────────
if (typeof Promise.withResolvers === 'undefined') {
  Promise.withResolvers = function () {
    var resolve, reject;
    var promise = new Promise(function (res, rej) {
      resolve = res;
      reject = rej;
    });
    return { promise: promise, resolve: resolve, reject: reject };
  };
}

// ── Promise.try — Chrome 130+ ─────────────────────────────────────────────────
if (typeof Promise['try'] === 'undefined') {
  Promise['try'] = function (fn) {
    return new Promise(function (resolve) {
      resolve(fn());
    });
  };
}

// ── Load the actual pdfjs worker AFTER polyfills are in place ─────────────────
// Dynamic import preserves execution order (polyfills first, worker second).
// The worker file registers itself via globalThis side-effects and
// responds with "ready" once message handlers are set up.
await import('./pdf.worker.min.mjs');
