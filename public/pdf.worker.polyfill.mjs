/**
 * pdf.worker.polyfill.mjs
 *
 * Wrapper around the real pdfjs worker that injects browser-compatibility
 * polyfills BEFORE the worker code runs.
 *
 * WHY THIS FILE EXISTS:
 *   pdfjs-dist uses modern JS APIs (Promise.try, Promise.withResolvers)
 *   inside the Web Worker thread. Workers run in an isolated context —
 *   main-thread polyfills do NOT reach them. Windows 7 caps at Chrome 109
 *   which is missing:
 *     • Promise.try          — Chrome 130+ only
 *     • Promise.withResolvers — Chrome 119+ only
 *
 * HOW IT WORKS:
 *   pdfParser.ts / meeshoEngine.ts point GlobalWorkerOptions.workerSrc here
 *   instead of directly to pdf.worker.min.mjs. This file polyfills first,
 *   then re-exports the real worker via ES module import.
 */

// ── Promise.try ─────────────────────────────────────────────────────────────
// Chrome 130+, Firefox 132+, Safari 18.2+
// Spec: https://tc39.es/proposal-promise-try/
if (typeof Promise['try'] === 'undefined') {
  Promise['try'] = function promiseTry(fn) {
    return new Promise(function (resolve) {
      resolve(fn());
    });
  };
}

// ── Promise.withResolvers ────────────────────────────────────────────────────
// Chrome 119+, Firefox 121+, Safari 17.4+
if (typeof Promise.withResolvers === 'undefined') {
  Promise.withResolvers = function withResolvers() {
    var resolve, reject;
    var promise = new Promise(function (res, rej) {
      resolve = res;
      reject = rej;
    });
    return { promise: promise, resolve: resolve, reject: reject };
  };
}

// ── Load the actual pdfjs worker ─────────────────────────────────────────────
// Both files live in /public so this relative import resolves correctly.
import './pdf.worker.min.mjs';
