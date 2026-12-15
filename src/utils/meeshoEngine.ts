import { PDFDocument, PDFPage, rgb } from 'pdf-lib';
import * as XLSX from 'xlsx';
import JSZip from 'jszip';
import { ExtractedPageData } from './pdfParser';
import { FEATURES } from '@/constants/features';
import { CropSettings, resolveCropBox } from '@/constants/cropConfig';
import { parseSortOrder, sanitizePermName } from '@/constants/sortPermutations';

export interface GeneratedFile {
  filename: string;
  blob: Blob;
}

export interface AdvancedSortSelection {
  enabled: boolean;
  fullOrder: string;
}

export interface ProcessOptions {
  sortOptions: Record<string, boolean>;
  crop: CropSettings;
  advancedSort?: AdvancedSortSelection;
  priorityExcelSkus?: string[];
}

export interface ProcessResult {
  higherQtyTotal: number;
  totalLabels: number;
  duplicateCount: number;
  generatedFiles: GeneratedFile[];
}

type MergedRecord = ExtractedPageData & { srcDocIdx: number; fileName: string };

function toBlob(bytes: Uint8Array, type: string): Blob {
  return new Blob([bytes as BlobPart], { type });
}

function applyCrop(page: PDFPage, pageWidth: number, pageHeight: number, crop: CropSettings) {
  const box = resolveCropBox(pageWidth, pageHeight, crop);
  page.setCropBox(box.x, box.y, box.width, box.height);
}

/**
 * Copies rec's page into targetDoc, redacting the bulk-quantity text if the
 * record is a high-qty page — mirrors engine.py's in-place redaction, which
 * (via fitz's shared page object) guarantees a bulk page is redacted
 * everywhere it ends up, including the 24-perm advanced sort. Because pdf-lib
 * copies pages instead of mutating a shared source, every generator that
 * might include a bulk record must go through this helper instead of copying
 * pages directly.
 */
async function copyRecordPageWithRedaction(
  targetDoc: PDFDocument,
  srcDocs: PDFDocument[],
  rec: MergedRecord
): Promise<PDFPage> {
  const srcDoc = srcDocs[rec.srcDocIdx];
  const [page] = await targetDoc.copyPages(srcDoc, [rec.pageNum]);

  if (rec.is_bulk) {
    if (
      rec.bulk_x_start !== null && rec.bulk_y_start !== null &&
      rec.bulk_x_end !== null && rec.bulk_y_end !== null
    ) {
      const width = rec.bulk_x_end - rec.bulk_x_start + 10;
      const height = (rec.bulk_y_end - rec.bulk_y_start) + 10;

      page.drawRectangle({
        x: rec.bulk_x_start - 5,
        y: rec.bulk_y_start - 5,
        width,
        height,
        color: rgb(1, 1, 1),
      });

      page.drawText(`[ ${rec.qty} ]`, {
        x: rec.bulk_x_start - 5,
        y: rec.bulk_y_start,
        size: 14,
        color: rgb(1, 0, 0),
      });
    } else {
      // Fallback: If we know it's bulk but couldn't find the exact number's coordinates,
      // stamp the quantity prominently in the middle of the label area so it's not missed.
      const drawY = rec.invoiceSplitY ? rec.invoiceSplitY + 80 : 300;
      page.drawText(`[ QTY: ${rec.qty} ]`, {
        x: 100,
        y: drawY,
        size: 20,
        color: rgb(1, 0, 0),
      });
    }
  }

  return page;
}

/**
 * Builds one PDF from `records` (already sorted/grouped by the caller).
 * `variant` selects the crop applied to every page: 'full' uses the user's
 * normal crop settings; 'labelOnly'/'textOnly' crop to the top/bottom half
 * of the invoiceSplitY boundary (see pdfParser.computeInvoiceSplitY) — the
 * web equivalent of engine.py's without/only-text-invoice checkboxes.
 */
async function buildPdfVariant(
  srcDocs: PDFDocument[],
  records: MergedRecord[],
  variant: 'full' | 'labelOnly' | 'textOnly',
  crop: CropSettings
): Promise<Uint8Array | null> {
  if (records.length === 0) return null;
  const doc = await PDFDocument.create();

  for (const rec of records) {
    const page = await copyRecordPageWithRedaction(doc, srcDocs, rec);

    if (variant === 'full') {
      applyCrop(page, rec.pageWidth, rec.pageHeight, crop);
    } else if (variant === 'labelOnly') {
      const h = Math.max(1, rec.pageHeight - rec.invoiceSplitY);
      page.setCropBox(0, rec.invoiceSplitY, rec.pageWidth, h);
    } else {
      const bottomY = rec.invoiceBottomY || 0;
      const h = Math.max(1, rec.invoiceSplitY - bottomY);
      page.setCropBox(0, bottomY, rec.pageWidth, h);
    }

    doc.addPage(page);
  }

  if (doc.getPageCount() === 0) return null;
  return doc.save();
}

/** rec.barcode || a per-page synthetic fallback, so records with a failed
 *  barcode extraction never falsely collide with each other as duplicates. */
function computeDedupeKey(rec: MergedRecord): string {
  return rec.barcode || `__nokey_${rec.srcDocIdx}_${rec.pageNum}`;
}

/**
 * Exact, case-sensitive, character-code comparison. Every byte matters —
 * spaces, slashes, dots, dashes, @, #, etc. are all significant, and
 * upper/lower case are distinct.  This replaces localeCompare which
 * performs locale-aware collation that can fold case or normalize unicode.
 */
function exactCompare(a: string, b: string): number {
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i++) {
    const diff = a.charCodeAt(i) - b.charCodeAt(i);
    if (diff !== 0) return diff;
  }
  return a.length - b.length;
}

function getSortFieldValue(rec: MergedRecord, key: string): string {
  switch (key) {
    case 'Courier': return rec.Courier;
    case 'SKU': return rec.sku_raw;
    case 'Color': return rec.Color;
    case 'Size': return rec.Size;
    default: return '';
  }
}

async function buildZip(files: { filename: string; data: Uint8Array }[], zipName: string): Promise<GeneratedFile | null> {
  if (files.length === 0) return null;
  const zip = new JSZip();
  for (const f of files) zip.file(f.filename, f.data);
  const blob = await zip.generateAsync({ type: 'blob' });
  return { filename: zipName, blob };
}

/** Excel sheet names can't contain : \ / ? * [ ], can't be empty, can't
 *  exceed 31 chars, and must be unique within the workbook — raw seller
 *  names extracted from PDF text routinely violate all of these (e.g. "M/S
 *  Traders", "Seller: ABC [Unit-2]"), which previously crashed
 *  book_append_sheet and aborted the whole report (and, since that error
 *  propagated out of processMeeshoPDFs, silently killed every other
 *  already-generated download too). */
function sanitizeSheetName(rawName: string, usedNames: Set<string>): string {
  let clean = (rawName || "Unknown").replace(/[:\\/?*\[\]]/g, '_').trim();
  if (!clean) clean = "Unknown";
  clean = clean.substring(0, 31);

  let finalName = clean;
  let counter = 1;
  while (usedNames.has(finalName.toLowerCase())) {
    const suffix = `_${counter}`;
    finalName = clean.substring(0, 31 - suffix.length) + suffix;
    counter++;
  }
  usedNames.add(finalName.toLowerCase());
  return finalName;
}

function buildWorkbook(opts: {
  includeSummary: boolean;
  includeSellerSheets: boolean;
  includeOrderDetails: boolean;
  includeBarcodeColumn: boolean;
  skuSummary: Record<string, number>;
  sellerData: Record<string, Record<string, number>>;
  detailRows: MergedRecord[];
}): XLSX.WorkBook | null {
  const wb = XLSX.utils.book_new();
  const usedSheetNames = new Set<string>();
  let hasSheet = false;

  if (opts.includeSummary) {
    const summaryData = Object.entries(opts.skuSummary).map(([sku, qty]) => ({ 'SKU Name': sku, 'Total Quantity': qty }));
    if (summaryData.length > 0) {
      const name = sanitizeSheetName("All_Summary", usedSheetNames);
      try {
        XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(summaryData), name);
        hasSheet = true;
      } catch (err) {
        console.error("Failed to add All_Summary sheet:", err);
      }
    }
  }

  if (opts.includeSellerSheets) {
    for (const [seller, skus] of Object.entries(opts.sellerData)) {
      const sData = Object.entries(skus).map(([sku, qty]) => ({ 'SKU Name': sku, 'Total Quantity': qty }));
      if (sData.length > 0) {
        const safeName = sanitizeSheetName(seller, usedSheetNames);
        try {
          XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sData), safeName);
          hasSheet = true;
        } catch (err) {
          console.error(`Failed to add seller sheet "${safeName}":`, err);
        }
      }
    }
  }

  if (opts.includeOrderDetails && opts.detailRows.length > 0) {
    const rows = opts.detailRows.map(r => {
      const row: Record<string, string | number> = {
        Courier: r.Courier, SKU: r.SKU, Size: r.Size, Color: r.Color, Qty: r.qty, Seller: r.seller,
      };
      if (opts.includeBarcodeColumn) row['Barcode'] = r.barcode;
      return row;
    });
    const name = sanitizeSheetName("Order_Summary", usedSheetNames);
    try {
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(rows), name);
      hasSheet = true;
    } catch (err) {
      console.error("Failed to add Order_Summary sheet:", err);
    }
  }

  return hasSheet ? wb : null;
}

let pdfjsLibCache: typeof import('pdfjs-dist') | null = null;

async function getPdfjs() {
  if (!pdfjsLibCache) {
    pdfjsLibCache = await import('pdfjs-dist');
    if (typeof window !== 'undefined') {
      pdfjsLibCache.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
    }
  }
  return pdfjsLibCache;
}

/** Crops rec's page first (tight label crop, not the full original page),
 *  then rasterizes it to a PNG via an off-screen canvas. Browser-only —
 *  no server/node canvas package needed since this all runs client-side. */
async function renderRecordToPng(srcDocs: PDFDocument[], rec: MergedRecord, crop: CropSettings): Promise<Blob> {
  const tempDoc = await PDFDocument.create();
  const page = await copyRecordPageWithRedaction(tempDoc, srcDocs, rec);
  applyCrop(page, rec.pageWidth, rec.pageHeight, crop);
  tempDoc.addPage(page);
  const bytes = await tempDoc.save();

  const pdfjsLib = await getPdfjs();
  const loadingTask = pdfjsLib.getDocument({ data: bytes.slice() });
  const pdf = await loadingTask.promise;
  const pdfPage = await pdf.getPage(1);
  const viewport = pdfPage.getViewport({ scale: 2 });

  const canvas = document.createElement('canvas');
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas context unavailable');

  await pdfPage.render({ canvasContext: ctx, viewport }).promise;

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to render label image'));
    }, 'image/png');
  });
}

export async function processMeeshoPDFs(
  extractedData: { data: ExtractedPageData[]; srcBlob: ArrayBuffer; fileName: string }[],
  options: ProcessOptions,
  onProgress: (msg: string, progress: number) => void
): Promise<ProcessResult> {
  const { sortOptions, crop, advancedSort, priorityExcelSkus } = options;

  onProgress("Initializing Processing Engine...", 8);

  const srcDocs: PDFDocument[] = [];
  try {
    for (const file of extractedData) {
      srcDocs.push(await PDFDocument.load(file.srcBlob));
    }
  } catch (err: any) {
    console.error("Error loading PDF documents:", err);
    throw new Error(`Failed to load PDF documents: ${err.message || 'Unknown error'}`);
  }

  let allRecords: MergedRecord[] = [];
  extractedData.forEach((file, idx) => {
    allRecords = allRecords.concat(file.data.map(d => ({ ...d, srcDocIdx: idx, fileName: file.fileName })));
  });

  const generatedFiles: GeneratedFile[] = [];
  let duplicateCount = 0;

  // --- Duplicate Check (report before any removal) ---
  onProgress("Checking for duplicate labels...", 15);
  if (sortOptions[FEATURES.DUPLICATE_CHECK]) {
    const seen = new Set<string>();
    const dupes: MergedRecord[] = [];
    for (const rec of allRecords) {
      const key = computeDedupeKey(rec);
      if (seen.has(key)) dupes.push(rec);
      else seen.add(key);
    }
    duplicateCount = dupes.length;
    if (dupes.length > 0) {
      const bytes = await buildPdfVariant(srcDocs, dupes, 'full', crop);
      if (bytes) generatedFiles.push({ filename: "duplicates.pdf", blob: toBlob(bytes, 'application/pdf') });
    }
  }

  // --- Remove Duplicate (everything below uses the deduplicated list) ---
  if (sortOptions[FEATURES.REMOVE_DUPLICATE]) {
    const seen = new Set<string>();
    allRecords = allRecords.filter(rec => {
      const key = computeDedupeKey(rec);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  // --- Global summaries (post-dedupe, includes bulk qty like engine.py) ---
  const skuSummary: Record<string, number> = {};
  const sellerData: Record<string, Record<string, number>> = {};
  for (const rec of allRecords) {
    skuSummary[rec.sku_raw] = (skuSummary[rec.sku_raw] || 0) + rec.qty;
    if (!sellerData[rec.seller]) sellerData[rec.seller] = {};
    sellerData[rec.seller][rec.sku_raw] = (sellerData[rec.seller][rec.sku_raw] || 0) + rec.qty;
  }

  const bulkRecords = allRecords.filter(r => r.is_bulk);
  const normalRecords = allRecords.filter(r => !r.is_bulk);

  // --- High Qty Separate ---
  onProgress("Redacting high quantity orders...", 25);
  if (sortOptions[FEATURES.HIGH_QTY] && bulkRecords.length > 0) {
    const bytes = await buildPdfVariant(srcDocs, bulkRecords, 'full', crop);
    if (bytes) generatedFiles.push({ filename: "highqty.pdf", blob: toBlob(bytes, 'application/pdf') });
  }

  // --- Baseline cropped originals (always runs; closes the "nothing downloads" gap) ---
  // Merged into ONE file across every uploaded PDF (original file/page order,
  // no sorting) — matches how allsortcurrier.pdf / allsortsku.pdf / highqty.pdf
  // already combine records from all uploaded files into a single output,
  // instead of leaving multi-file uploads as separate per-file downloads.
  onProgress("Generating cropped originals...", 32);
  {
    const baselineRecords = [...allRecords].sort((a, b) => {
      if (a.srcDocIdx !== b.srcDocIdx) return a.srcDocIdx - b.srcDocIdx;
      return a.pageNum - b.pageNum;
    });

    if (sortOptions[FEATURES.INVOICE_LABEL_ONLY]) {
      const labelBytes = await buildPdfVariant(srcDocs, baselineRecords, 'labelOnly', crop);
      if (labelBytes) {
        generatedFiles.push({ filename: "invoice_labels.pdf", blob: toBlob(labelBytes, 'application/pdf') });
      }
    }
    
    if (sortOptions[FEATURES.INVOICE_TEXT_ONLY]) {
      const textBytes = await buildPdfVariant(srcDocs, baselineRecords, 'textOnly', crop);
      if (textBytes) {
        generatedFiles.push({ filename: "text_invoices.pdf", blob: toBlob(textBytes, 'application/pdf') });
      }
    }
  }

  // --- Courier Sort ---
  onProgress("Sorting by Courier...", 40);
  if (sortOptions[FEATURES.SORT_COURIER] && normalRecords.length > 0) {
    const sorted = [...normalRecords].sort((a, b) => {
      const courierCmp = exactCompare(a.Courier, b.Courier);
      if (courierCmp !== 0) return courierCmp;
      return exactCompare(a.sku_raw, b.sku_raw);
    });
    const bytes = await buildPdfVariant(srcDocs, sorted, 'full', crop);
    if (bytes) generatedFiles.push({ filename: "allsortcurrier.pdf", blob: toBlob(bytes, 'application/pdf') });
  }

  // --- SKU Sort (optionally weighted by Priority SKU Excel) ---
  onProgress("Sorting by SKU...", 46);
  if (sortOptions[FEATURES.SORT_SKU] && normalRecords.length > 0) {
    let weightMap: Record<string, number> | null = null;

    if (sortOptions[FEATURES.PRIORITY_SKU_EXCEL] && priorityExcelSkus && priorityExcelSkus.length > 0) {
      const detectedSkus = Array.from(new Set(normalRecords.map(r => r.sku_raw)));
      const prioritized = priorityExcelSkus.filter(s => detectedSkus.includes(s));
      const remaining = detectedSkus.filter(s => !prioritized.includes(s)).sort();
      const finalOrder = [...prioritized, ...remaining];
      weightMap = {};
      finalOrder.forEach((sku, idx) => { weightMap![sku] = idx; });
    }

    const sorted = [...normalRecords].sort((a, b) => {
      if (weightMap) {
        const wa = weightMap[a.sku_raw] ?? Number.MAX_SAFE_INTEGER;
        const wb = weightMap[b.sku_raw] ?? Number.MAX_SAFE_INTEGER;
        if (wa !== wb) return wa - wb;
      } else {
        const skuCmp = exactCompare(a.sku_raw, b.sku_raw);
        if (skuCmp !== 0) return skuCmp;
      }
      return exactCompare(a.Courier, b.Courier);
    });

    const bytes = await buildPdfVariant(srcDocs, sorted, 'full', crop);
    if (bytes) generatedFiles.push({ filename: "allsortsku.pdf", blob: toBlob(bytes, 'application/pdf') });
  }

  // --- PDF Report / Courier-Wise Split (zipped; optionally with invoice-split variants) ---
  onProgress("Building courier-wise split...", 55);
  if (sortOptions[FEATURES.PDF] && normalRecords.length > 0) {
    const couriers = Array.from(new Set(normalRecords.map(r => r.Courier))).sort();
    const courierFiles: { filename: string; data: Uint8Array }[] = [];

    for (const courier of couriers) {
      const group = normalRecords.filter(r => r.Courier === courier).sort((a, b) => exactCompare(a.sku_raw, b.sku_raw));

      const full = await buildPdfVariant(srcDocs, group, 'full', crop);
      if (full) courierFiles.push({ filename: `${courier}.pdf`, data: full });

      if (sortOptions[FEATURES.INVOICE_LABEL_ONLY]) {
        const label = await buildPdfVariant(srcDocs, group, 'labelOnly', crop);
        if (label) courierFiles.push({ filename: `invoice_${courier}.pdf`, data: label });
      }
      if (sortOptions[FEATURES.INVOICE_TEXT_ONLY]) {
        const text = await buildPdfVariant(srcDocs, group, 'textOnly', crop);
        if (text) courierFiles.push({ filename: `text_${courier}.pdf`, data: text });
      }
    }

    const zipFile = await buildZip(courierFiles, "courier_split.zip");
    if (zipFile) generatedFiles.push(zipFile);
  }

  // --- Advanced Sort (24-permutation hierarchical order, bulk included per engine.py) ---
  onProgress("Applying advanced sort order...", 65);
  if (advancedSort?.enabled && advancedSort.fullOrder) {
    const keys = parseSortOrder(advancedSort.fullOrder);
    const sorted = [...allRecords].sort((a, b) => {
      for (const k of keys) {
        const cmp = exactCompare(getSortFieldValue(a, k), getSortFieldValue(b, k));
        if (cmp !== 0) return cmp;
      }
      return 0;
    });

    const permName = sanitizePermName(advancedSort.fullOrder);
    const variantFiles: { filename: string; data: Uint8Array }[] = [];

    const full = await buildPdfVariant(srcDocs, sorted, 'full', crop);
    if (full) variantFiles.push({ filename: `sort_${permName}.pdf`, data: full });

    if (sortOptions[FEATURES.INVOICE_LABEL_ONLY]) {
      const label = await buildPdfVariant(srcDocs, sorted, 'labelOnly', crop);
      if (label) variantFiles.push({ filename: `invoice_${permName}.pdf`, data: label });
    }
    if (sortOptions[FEATURES.INVOICE_TEXT_ONLY]) {
      const text = await buildPdfVariant(srcDocs, sorted, 'textOnly', crop);
      if (text) variantFiles.push({ filename: `text_${permName}.pdf`, data: text });
    }

    if (variantFiles.length > 1) {
      const zipFile = await buildZip(variantFiles, `sort_${permName}.zip`);
      if (zipFile) generatedFiles.push(zipFile);
    } else if (variantFiles.length === 1) {
      generatedFiles.push({ filename: variantFiles[0].filename, blob: toBlob(variantFiles[0].data, 'application/pdf') });
    }
  }

  // --- Excel / Seller Wise Excel / Order Summary ---
  onProgress("Building Excel reports...", 78);
  if (sortOptions[FEATURES.EXCEL] || sortOptions[FEATURES.SELLER_EXCEL] || sortOptions[FEATURES.ORDER_SUMMARY]) {
    try {
      const wb = buildWorkbook({
        includeSummary: !!sortOptions[FEATURES.EXCEL],
        includeSellerSheets: !!sortOptions[FEATURES.EXCEL] || !!sortOptions[FEATURES.SELLER_EXCEL],
        includeOrderDetails: !!sortOptions[FEATURES.ORDER_SUMMARY],
        includeBarcodeColumn: !!sortOptions[FEATURES.BARCODE],
        skuSummary,
        sellerData,
        detailRows: allRecords,
      });
      if (wb) {
        const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
        generatedFiles.push({
          filename: "excelreport.xlsx",
          blob: new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }),
        });
      }
    } catch (err: any) {
      // Never let a report-generation failure take down the whole batch —
      // every other already-built file (courier/SKU sorts, high-qty, etc.)
      // must still be returned and downloadable.
      console.error("Excel generation failed:", err);
    }
  }

  // --- Merge (all uploaded pages, original order, no sorting) ---
  onProgress("Merging uploaded PDFs...", 85);
  if (sortOptions[FEATURES.MERGE]) {
    const orderedForMerge = [...allRecords].sort((a, b) => {
      if (a.srcDocIdx !== b.srcDocIdx) return a.srcDocIdx - b.srcDocIdx;
      return a.pageNum - b.pageNum;
    });
    const bytes = await buildPdfVariant(srcDocs, orderedForMerge, 'full', crop);
    if (bytes) generatedFiles.push({ filename: "merged.pdf", blob: toBlob(bytes, 'application/pdf') });
  }

  // --- Image Rename (each label rendered to a renamed PNG, zipped) ---
  onProgress("Rendering renamed label images...", 92);
  if (sortOptions[FEATURES.IMAGE_RENAME] && allRecords.length > 0) {
    const imageFiles: { filename: string; data: Uint8Array }[] = [];
    let idx = 1;
    for (const rec of allRecords) {
      try {
        const blob = await renderRecordToPng(srcDocs, rec, crop);
        const buf = new Uint8Array(await blob.arrayBuffer());
        imageFiles.push({ filename: `${rec.Courier}_${rec.SKU}_${idx}.png`, data: buf });
      } catch (err) {
        console.error("Image render failed for label", idx, err);
      }
      idx++;
    }
    if (imageFiles.length > 0) {
      const zipFile = await buildZip(imageFiles, "renamed_labels.zip");
      if (zipFile) generatedFiles.push(zipFile);
    }
  }

  // --- Fallback: If no files were generated (e.g. only Crop was selected), return a default cropped PDF ---
  if (generatedFiles.length === 0 && allRecords.length > 0) {
    onProgress("Building cropped labels...", 95);
    const orderedForMerge = [...allRecords].sort((a, b) => {
      if (a.srcDocIdx !== b.srcDocIdx) return a.srcDocIdx - b.srcDocIdx;
      return a.pageNum - b.pageNum;
    });
    const bytes = await buildPdfVariant(srcDocs, orderedForMerge, 'full', crop);
    if (bytes) generatedFiles.push({ filename: "cropped_labels.pdf", blob: toBlob(bytes, 'application/pdf') });
  }

  onProgress("Processing Complete", 100);

  return {
    higherQtyTotal: bulkRecords.length,
    totalLabels: allRecords.length,
    duplicateCount,
    generatedFiles,
  };
}
