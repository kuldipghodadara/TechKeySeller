// ── Main-thread polyfills for pdfjs-dist ────────────────────────────────────
// These run on the main thread. The WORKER-thread equivalents live in
// /public/pdf.worker.polyfill.mjs (loaded via GlobalWorkerOptions.workerSrc).

// Promise.withResolvers — Chrome 119+, Firefox 121+, Safari 17.4+
if (typeof Promise.withResolvers === 'undefined') {
  (Promise as any).withResolvers = function <T>() {
    let resolve!: (value: T | PromiseLike<T>) => void;
    let reject!: (reason?: unknown) => void;
    const promise = new Promise<T>((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  };
}

// Promise.try — Chrome 130+, Firefox 132+, Safari 18.2+
if (typeof (Promise as any)['try'] === 'undefined') {
  (Promise as any)['try'] = function <T>(fn: () => T | PromiseLike<T>): Promise<T> {
    return new Promise<T>((resolve) => resolve(fn()));
  };
}

// Uint8Array.prototype.toHex (Chrome 124+)
if (typeof (Uint8Array.prototype as any).toHex === 'undefined') {
  (Uint8Array.prototype as any).toHex = function () {
    return Array.from(this as Uint8Array).map(b => b.toString(16).padStart(2, '0')).join('');
  };
}

// Fallback for .hex() just in case the error was literal or mangled
if (typeof (Uint8Array.prototype as any).hex === 'undefined') {
  (Uint8Array.prototype as any).hex = function () {
    return Array.from(this as Uint8Array).map(b => b.toString(16).padStart(2, '0')).join('');
  };
}

// structuredClone — Chrome 98+, Firefox 94+, Safari 15.4+
// pdfjs-dist v6 uses this in LoopbackPort.postMessage() (fake-worker mode),
// called for every message exchanged between the main thread and the
// simulated worker. Without it the entire PDF load throws ReferenceError.
if (typeof globalThis.structuredClone === 'undefined') {
  (globalThis as any).structuredClone = function cloneValue(val: unknown): unknown {
    if (val === null || typeof val !== 'object') return val;
    // ArrayBuffer — slice produces a true copy
    if (val instanceof ArrayBuffer) return val.slice(0);
    // All TypedArray / DataView views (Uint8Array, Int32Array, etc.)
    if (ArrayBuffer.isView(val)) {
      const src = val as ArrayBufferView;
      return new (src.constructor as { new(buf: ArrayBuffer): ArrayBufferView })(
        (src.buffer as ArrayBuffer).slice(0)
      );
    }
    // Date
    if (val instanceof Date) return new Date(val.getTime());
    // Array — recurse each element
    if (Array.isArray(val)) return val.map(cloneValue);
    // Plain object — recurse own enumerable keys
    const result: Record<string, unknown> = {};
    for (const key of Object.keys(val as object)) {
      result[key] = cloneValue((val as Record<string, unknown>)[key]);
    }
    return result;
  };
}

// Import types only, so they don't break SSR
import type * as pdfjsLibType from 'pdfjs-dist';

let pdfjsLib: typeof pdfjsLibType | null = null;

export interface ExtractedPageData {
  pageNum: number;
  Courier: string;
  SKU: string;
  Size: string;
  Color: string;
  is_bulk: boolean;
  sku_raw: string;
  seller: string;
  qty: number;
  bulk_y_start: number | null;
  bulk_y_end: number | null;
  bulk_x_start: number | null;
  bulk_x_end: number | null;
  /** Best-effort AWB/tracking token; "" if none could be detected. */
  barcode: string;
  /** Bottom-up Y coordinate of the label/tax-invoice boundary (pageHeight/2 fallback). */
  invoiceSplitY: number;
  /** Bottom-up Y coordinate of the lowest text found in the invoice section. */
  invoiceBottomY: number;
  pageWidth: number;
  pageHeight: number;
  Zone: string;
  sku_x_end: number | null;
  sku_y_start: number | null;
}

interface TextWord {
  str: string;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

const COURIER_MAP: Record<string, string> = {
  "valmo": "Valmo",
  "valmoplus": "Valmo",
  "delhivery": "Delhivery",
  "xpress": "Xpressbees",
  "shadowfax": "Shadowfax",
  "ecom": "Ecom_Express",
  "ekart": "Ekart"
};

/**
 * Extracts seller name based on "if undelivered, return to" anchor.
 */
function extractSellerName(words: TextWord[]): string {
  // 1. Group words by y-coordinate (tolerance 4px)
  const yGroups: { [y: number]: TextWord[] } = {};
  for (const w of words) {
    let foundY = -1;
    for (const yStr of Object.keys(yGroups)) {
      const y = parseFloat(yStr);
      if (Math.abs(y - w.y0) < 4) {
        foundY = y;
        break;
      }
    }
    if (foundY === -1) {
      yGroups[w.y0] = [w];
    } else {
      yGroups[foundY].push(w);
    }
  }

  // 2. Merge words into segments (columns) on each line if gap < 35px
  interface Segment { str: string; y0: number; x0: number; x1: number; }
  const allSegments: Segment[] = [];
  
  for (const yStr of Object.keys(yGroups)) {
    const y = parseFloat(yStr);
    const lineWords = yGroups[y].sort((a, b) => a.x0 - b.x0);
    
    let curStr = lineWords[0].str;
    let curX0 = lineWords[0].x0;
    let curX1 = lineWords[0].x1;

    for (let i = 1; i < lineWords.length; i++) {
      const w = lineWords[i];
      if (w.x0 - curX1 > 35) { // Large gap = new column
        allSegments.push({ str: curStr, y0: y, x0: curX0, x1: curX1 });
        curStr = w.str;
        curX0 = w.x0;
        curX1 = w.x1;
      } else {
        curStr += ' ' + w.str;
        curX1 = Math.max(curX1, w.x1);
      }
    }
    allSegments.push({ str: curStr, y0: y, x0: curX0, x1: curX1 });
  }

  // 3. Find the anchor segment
  let anchorSeg: Segment | null = null;
  for (const seg of allSegments) {
    if (seg.str.toLowerCase().includes("undelivered")) {
      anchorSeg = seg;
      break;
    }
  }

  if (anchorSeg) {
    // 4. Find segments below the anchor in the exact same column (left aligned)
    const belowSegs = allSegments.filter(s => 
      s.y0 < anchorSeg!.y0 - 2 && 
      s.x0 > anchorSeg!.x0 - 50 && 
      s.x0 < anchorSeg!.x0 + 150 // Reject right-column items
    );
    
    if (belowSegs.length > 0) {
      // Find the closest segment directly below (highest y0)
      let max_y = -1;
      let closestSeg: Segment | null = null;
      for (const s of belowSegs) {
        if (s.y0 > max_y) {
          max_y = s.y0;
          closestSeg = s;
        }
      }
      
      if (closestSeg) {
        let rawSeller = closestSeg.str.trim();
        rawSeller = rawSeller.replace(/[\\/*?\[\]:|<>"]/g, '_').replace(/\s+/g, ' ').substring(0, 31);
        if (rawSeller) return rawSeller;
      }
    }
  }

  return "Unknown_Seller";
}

const BARCODE_ANCHORS = ['awb no', 'awb number', 'awb', 'tracking id', 'tracking no', 'tracking number'];
const DIGIT_RUN_REGEX = /\d{10,15}/;

/**
 * Best-effort AWB/tracking-number extraction. No reference implementation
 * exists for this anywhere in UserSoft (engine.py has no barcode/AWB logic
 * at all) — this mirrors extractSellerName's anchor-phrase-then-adjacent-item
 * pattern. Never throws; returns "" if nothing plausible is found.
 */
function extractBarcode(words: TextWord[]): string {
  for (const anchor of BARCODE_ANCHORS) {
    for (let i = 0; i < words.length; i++) {
      const lower = words[i].str.toLowerCase();
      if (!lower.includes(anchor)) continue;

      const sameItemMatch = words[i].str.match(DIGIT_RUN_REGEX);
      if (sameItemMatch) return sameItemMatch[0];

      for (let j = i + 1; j < Math.min(i + 4, words.length); j++) {
        const nextMatch = words[j].str.match(DIGIT_RUN_REGEX);
        if (nextMatch) return nextMatch[0];
      }
    }
  }

  // Fallback: longest standalone 10-15 digit run anywhere on the page.
  let longest = "";
  for (const w of words) {
    const match = w.str.match(DIGIT_RUN_REGEX);
    if (match && match[0].length > longest.length) longest = match[0];
  }
  return longest;
}

/**
 * Re-derivation of engine.py's get_invoice_boundaries anchor search
 * ("TAX INVOICE" then "BILL TO", first match more than 100pt from the page
 * top), adapted to pdfjs's bottom-left/y-up coordinate space (this file
 * already treats item y-values as bottom-up, see parsePdfFile below).
 * Falls back to the page's vertical midpoint, matching engine.py.
 */
function computeInvoiceSplitY(words: TextWord[], pageHeight: number): number {
  const anchors = ['tax invoice', 'bill to'];
  for (const anchor of anchors) {
    for (const w of words) {
      if (w.str.toLowerCase().includes(anchor) && w.y1 < pageHeight - 100) {
        return w.y0;
      }
    }
  }
  return pageHeight / 2;
}

function computeInvoiceBottomY(words: TextWord[], splitY: number): number {
  let bottomY = splitY;
  for (const w of words) {
    if (w.y0 < splitY && w.y0 < bottomY) {
      bottomY = w.y0;
    }
  }
  return Math.max(0, bottomY - 10); // 10pt padding below the lowest text
}

export async function parsePdfFile(file: File): Promise<{ data: ExtractedPageData[], srcBlob: ArrayBuffer }> {
  if (!pdfjsLib) {
    pdfjsLib = await import('pdfjs-dist');
    if (typeof window !== 'undefined') {
      // Point pdfjs at the local static worker file.
      // The worker file (/public/pdf.worker.min.js) already includes its own
      // Promise.withResolvers and Promise.try polyfills, so it runs correctly
      // on Chrome 94–109 (the realistic Windows 7 range). The main-thread
      // polyfills above (structuredClone, Promise.withResolvers, Promise.try)
      // cover the main bundle for Chrome < 98/119/130 respectively.
      //
      // NOTE: pdfjs-dist must NOT be in next.config transpilePackages — SWC
      // transforms private class fields (#) into WeakMaps which breaks pdfjs's
      // internal state management and causes the 'docId undefined' crash.
      pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
    }
  }

  const arrayBuffer = await file.arrayBuffer();
  
  // Clone the arrayBuffer before passing to pdfjs to prevent it from being detached by the worker
  const arrayBufferForPdfJs = arrayBuffer.slice(0);
  const loadingTask = pdfjsLib.getDocument({ data: arrayBufferForPdfJs });
  const pdfDoc = await loadingTask.promise;
  
  const pageRecords: ExtractedPageData[] = [];

  for (let pageNum = 1; pageNum <= pdfDoc.numPages; pageNum++) {
    const page = await pdfDoc.getPage(pageNum);
    const textContent = await page.getTextContent();
    const items = textContent.items as any[];
    const viewport = page.getViewport({ scale: 1 });
    const pageWidth = viewport.width;
    const pageHeight = viewport.height;

    // Convert items into a simpler format: { str, x, y, width, height }
    const words = items.map(item => {
      // transform[4] is x, transform[5] is y
      const tx = item.transform;
      return {
        str: item.str.trim(),
        x0: tx[4],
        y0: tx[5], // Note: pdfjs uses bottom-left origin for y (y goes up).
        width: item.width,
        height: item.height,
        x1: tx[4] + item.width,
        y1: tx[5] + item.height
      };
    }).filter(w => w.str.length > 0);

    const pageText = items.map(item => item.str).join(' ').toLowerCase();

    // 1. Identify Seller
    const currentSeller = extractSellerName(words);

    // 2. Identify Courier
    let partner = "Other";
    for (const [key, formal] of Object.entries(COURIER_MAP)) {
      if (pageText.includes(key)) {
        partner = formal;
        break;
      }
    }

    let skuValue = "Unknown";
    let sizeValue = "FreeSize";
    let currentQty = 1;
    let colorValue = "Generic";
    
    let isBulk = false;
    let bYStart: number | null = null, bYEnd: number | null = null;
    let bXStart: number | null = null, bXEnd: number | null = null;
    let skuXEnd: number | null = null, skuYStart: number | null = null;
    let zoneValue = "UNKNOWN";

    // ──────────────────────────────────────────────────────────────────────────
    // FLIPKART LABEL PARSING (based on actual label structure):
    //
    //  Table header row: "SKU ID | Description"       [QTY column] → "QTY"
    //  Data row:         "1 Cooler_2 | Product name"  [QTY value]  → "1"
    //  Bottom-right box: "B3"  ← this is the Zone
    //
    // Strategy:
    //  A) Group all text items into horizontal lines by Y coordinate.
    //  B) Find the header line containing "sku" + ("description" or "id").
    //  C) Also find the QTY column header X position on the same header row.
    //  D) Look at the next 1-3 lines below header for data containing "|".
    //     Split on "|", first part before pipe gives the SKU token.
    //  E) For QTY, find any number near the QTY column X in the data rows.
    //  F) Zone = the tallest/largest short text item in the bottom-right area.
    // ──────────────────────────────────────────────────────────────────────────

    // Group words into lines (tolerance ±4 px on y0)
    const lineMap = new Map<number, { str: string; x0: number; x1: number; y0: number; y1: number; height: number }[]>();
    for (const w of words) {
      let foundKey = -1;
      for (const k of lineMap.keys()) {
        if (Math.abs(k - w.y0) < 4) { foundKey = k; break; }
      }
      if (foundKey === -1) lineMap.set(w.y0, [w]);
      else lineMap.get(foundKey)!.push(w);
    }
    // Sort lines: descending y0 = top of page first (PDF y goes up)
    const sortedLines = [...lineMap.entries()]
      .sort((a, b) => b[0] - a[0])
      .map(([y, ws]) => ({ y, words: ws.sort((a, b) => a.x0 - b.x0) }));

    // --- A: Find the SKU table header row ---
    let skuHeaderIdx = -1;
    let qtyColX: number | null = null;

    for (let i = 0; i < sortedLines.length; i++) {
      const lineText = sortedLines[i].words.map(w => w.str).join(' ').toLowerCase();
      // Flipkart header: "SKU ID | Description" with "QTY" column to the right
      if (lineText.includes('sku') && (lineText.includes('description') || lineText.includes('id'))) {
        skuHeaderIdx = i;
        // Find QTY column center X in this row (or adjacent rows)
        for (let j = Math.max(0, i - 1); j <= Math.min(sortedLines.length - 1, i + 1); j++) {
          for (const w of sortedLines[j].words) {
            const wl = w.str.toLowerCase().replace(/[^a-z]/g, '');
            if (wl === 'qty' || wl === 'quantity') {
              qtyColX = (w.x0 + w.x1) / 2;
            }
          }
        }
        break;
      }
    }

    if (skuHeaderIdx !== -1) {
      // --- B: Scan the next few lines for the data row ---
      for (let di = skuHeaderIdx + 1; di < Math.min(skuHeaderIdx + 5, sortedLines.length); di++) {
        const lineWords = sortedLines[di].words;
        const lineText = lineWords.map(w => w.str).join(' ');

        // Look for the row that contains "|" separator (SKU | Description)
        if (lineText.includes('|')) {
          // Full line: "1 Cooler_2 | Sporty Cooling Rechargeable Fan USB Air Cooler"
          // Split on first "|" to get SKU part
          const beforePipe = lineText.split('|')[0].trim();
          // Remove any leading row-number digit (e.g. "1 Cooler_2" → strip "1")
          const tokens = beforePipe.split(/\s+/).filter(t => t.length > 0);
          const skuTokens = tokens.filter((t, idx) => !(idx === 0 && /^\d+$/.test(t)));
          if (skuTokens.length > 0) {
            skuValue = skuTokens.join(' ').trim();
            // Record SKU position for [Qty] annotation
            // Find the word in this line that contains the SKU
            const firstSkuPart = skuTokens[0];
            for (const w of lineWords) {
              if (w.str.includes(firstSkuPart) || firstSkuPart.includes(w.str)) {
                skuXEnd = w.x1;
                skuYStart = w.y0;
                break;
              }
            }
          }

          // --- C: Extract QTY from the QTY column in this data row ---
          if (qtyColX !== null) {
            for (const w of lineWords) {
              const cx = (w.x0 + w.x1) / 2;
              if (Math.abs(cx - qtyColX) < 50) {
                const num = parseInt(w.str.replace(/\D/g, ''), 10);
                if (!isNaN(num) && num > 0) {
                  currentQty = num;
                  if (num > 1) {
                    isBulk = true;
                    bXStart = w.x0;
                    bXEnd = w.x1;
                    bYStart = w.y0;
                    bYEnd = w.y1;
                  }
                  break;
                }
              }
            }
          }
          // Also check next line for standalone qty number under QTY column
          if (currentQty === 1 && qtyColX !== null && di + 1 < sortedLines.length) {
            for (const w of sortedLines[di + 1].words) {
              const cx = (w.x0 + w.x1) / 2;
              if (Math.abs(cx - qtyColX) < 50) {
                const num = parseInt(w.str.replace(/\D/g, ''), 10);
                if (!isNaN(num) && num > 0) {
                  currentQty = num;
                  if (num > 1) {
                    isBulk = true;
                    bXStart = w.x0; bXEnd = w.x1;
                    bYStart = w.y0; bYEnd = w.y1;
                  }
                  break;
                }
              }
            }
          }
          break; // Found data row, stop scanning
        }
      }
    }

    // --- Fallback SKU ---
    if (skuValue === 'Unknown' || skuValue.trim() === '') {
      // Try to match "SKU_CODE | Description" pattern anywhere in page text
      const pipeMatch = pageText.match(/(\b[a-z0-9][a-z0-9_-]{1,})\s*\|\s*[a-z]/i);
      if (pipeMatch) {
        skuValue = pipeMatch[1];
      } else {
        const fsnMatch = pageText.match(/fsn\s*[:\-]?\s*([a-z0-9_-]+)/i);
        if (fsnMatch) skuValue = fsnMatch[1];
        else skuValue = extractBarcode(words) || 'Unknown';
      }
    }

    // --- Fallback QTY ---
    if (currentQty === 1) {
      const qtyRx = pageText.match(/\bqty\b\s*(\d+)/i) || pageText.match(/\bquantity\b\s*[:\-]?\s*(\d+)/i);
      if (qtyRx) {
        const n = parseInt(qtyRx[1], 10);
        if (!isNaN(n) && n > 0) currentQty = n;
      }
    }

    // ── ZONE EXTRACTION ───────────────────────────────────────────────────────
    // From the Flipkart label image analysis:
    //   "Not for resale."  → bottom-left, y ≈ 12 (in 240×385 cropped space)
    //   "B3"               → bottom-right, y ≈ 27, x ≈ 190, h ≈ 14 (LARGE)
    //   "Printed at..."    → bottom-center, y ≈ 12
    //   "FMPC..."          → AWB barcode text, y ≈ 45
    //
    // Strategy: anchor on "Not for resale" to find the bottom of the label,
    // then search for zone pattern (letter + 1-2 digits) within ±80pt in Y,
    // to the right of the label centre. Falls back to page-percentage if
    // the anchor text is not found.
    //
    // Works for BOTH original full-size pages AND already-cropped 240×385 pages.
    // ─────────────────────────────────────────────────────────────────────────

    // Find the anchor: "Not for resale" is always near the zone box
    let anchorY: number | null = null;
    for (const w of words) {
      if (/not\s+for\s+resale/i.test(w.str)) {
        anchorY = w.y0;
        break;
      }
    }

    // Zone search bounds (relative to anchorY)
    const ZONE_ABOVE_ANCHOR = 80;   // Zone box is ~15-80pt ABOVE "Not for resale"
    const ZONE_BELOW_ANCHOR = 5;    // Small tolerance below anchor
    const zoneYMin = anchorY !== null ? anchorY - ZONE_BELOW_ANCHOR : 0;
    const zoneYMax = anchorY !== null ? anchorY + ZONE_ABOVE_ANCHOR : pageHeight * 0.35;

    // The zone must be on the RIGHT side of the label.
    // For cropped pages (W≈240): x > 140; For original pages (W≈595+): x > cropX + 140
    // Using 55% of page width as safe threshold in all cases
    const zoneXMin = pageWidth * 0.55;

    // EXACT zone pattern: one letter followed by 1-2 digits (e.g. B3, A1, C12)
    const ZONE_EXACT_RE = /^[A-Za-z]\d{1,2}$/;

    let exactZoneCandidates = words.filter(w =>
      w.y0 >= zoneYMin &&
      w.y0 <= zoneYMax &&
      w.x0 >= zoneXMin &&
      ZONE_EXACT_RE.test(w.str.trim())
    );

    // If no anchor was found, widen to full bottom-35% of page
    if (anchorY === null) {
      exactZoneCandidates = words.filter(w =>
        w.y0 < pageHeight * 0.35 &&
        w.x0 >= zoneXMin &&
        ZONE_EXACT_RE.test(w.str.trim())
      );
    }

    if (exactZoneCandidates.length > 0) {
      // Pick the one with the largest font height (zone box is always the boldest text)
      exactZoneCandidates.sort((a, b) => b.height - a.height);
      zoneValue = exactZoneCandidates[0].str.trim().toUpperCase();
    }

    const skuValueClean = skuValue.replace(/[\\/*?\[\]:|<>"]/g, '_').trim();
    const sizeValueClean = sizeValue.replace(/[\\/*?\[\]:|<>"]/g, '_').trim();
    const colorValueClean = colorValue.replace(/[\\/*?\[\]:|<>"]/g, '_').trim();

    pageRecords.push({
      pageNum: pageNum - 1, // PDF-lib uses 0-indexed pages
      Courier: partner,
      SKU: skuValueClean,
      Size: sizeValueClean,
      Color: colorValueClean,
      is_bulk: isBulk,
      sku_raw: skuValue,
      seller: currentSeller,
      qty: currentQty,
      bulk_x_start: bXStart,
      bulk_x_end: bXEnd,
      bulk_y_start: bYStart,
      bulk_y_end: bYEnd,
      barcode: extractBarcode(words),
      invoiceSplitY: computeInvoiceSplitY(words, pageHeight),
      invoiceBottomY: computeInvoiceBottomY(words, computeInvoiceSplitY(words, pageHeight)),
      pageWidth,
      pageHeight,
      Zone: zoneValue,
      sku_x_end: skuXEnd,
      sku_y_start: skuYStart
    });
  }

  return { data: pageRecords, srcBlob: arrayBuffer };
}
