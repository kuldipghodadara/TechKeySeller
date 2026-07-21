import { PDFDocument, rgb } from 'pdf-lib';
import { ExtractedPageData } from './pdfParser';

export interface GeneratedFile {
  filename: string;
  blob: Blob;
}

export type FlipkartSortingMode = 'none' | 'sku-zone' | 'zone-sku';

export interface ProcessFlipkartOptions {
  sortingMode: FlipkartSortingMode;
}

export interface ProcessFlipkartResult {
  totalLabels: number;
  higherQtyTotal: number;
  generatedFiles: GeneratedFile[];
}

type MergedRecord = ExtractedPageData & { srcDocIdx: number; fileName: string; globalIndex: number };

function toBlob(bytes: Uint8Array, type: string): Blob {
  return new Blob([bytes as BlobPart], { type });
}

/**
 * Natural sort comparator for strings that may contain numbers.
 * E.g.: "A1" < "A2" < "A10" < "B1" (not "A1" < "A10" < "A2" < "B1" alphabetically)
 */
function naturalCompare(a: string, b: string): number {
  const normalize = (s: string) => s.trim().toUpperCase().replace(/[-_\s]+/g, '_');
  const na = normalize(a);
  const nb = normalize(b);
  if (na === nb) return 0;

  // Split into alpha and numeric segments for natural ordering
  const re = /(\d+)|(\D+)/g;
  const aParts = na.match(re) || [];
  const bParts = nb.match(re) || [];
  const len = Math.min(aParts.length, bParts.length);

  for (let i = 0; i < len; i++) {
    const aIsNum = /^\d+$/.test(aParts[i]);
    const bIsNum = /^\d+$/.test(bParts[i]);

    if (aIsNum && bIsNum) {
      const diff = parseInt(aParts[i], 10) - parseInt(bParts[i], 10);
      if (diff !== 0) return diff;
    } else {
      const diff = aParts[i].localeCompare(bParts[i]);
      if (diff !== 0) return diff;
    }
  }
  return aParts.length - bParts.length;
}

/**
 * Normalize zone for comparison — empty/unknown zones sort to the END.
 */
function zoneKey(zone: string | undefined): string {
  const z = (zone || '').trim();
  // Push blank/unknown zones to end
  if (!z || z === 'UNKNOWN' || z === 'Unknown') return '\uFFFF';
  return z.toUpperCase();
}

/**
 * Normalize SKU for comparison — case-insensitive, treat _ and - equally.
 */
function skuKey(sku: string | undefined): string {
  return (sku || 'Unknown').trim().toUpperCase().replace(/[-]/g, '_');
}

/**
 * Primary sort function applying the chosen mode.
 * Both normal and high-qty records are sorted the same way.
 */
export function compareSkuThenZone(a: MergedRecord, b: MergedRecord): number {
  const skuA = skuKey(a.SKU);
  const skuB = skuKey(b.SKU);
  const skuCmp = naturalCompare(skuA, skuB);
  if (skuCmp !== 0) return skuCmp;

  const zoneA = zoneKey(a.Zone);
  const zoneB = zoneKey(b.Zone);
  const zoneCmp = naturalCompare(zoneA, zoneB);
  if (zoneCmp !== 0) return zoneCmp;

  return a.globalIndex - b.globalIndex;
}

export function compareZoneThenSku(a: MergedRecord, b: MergedRecord): number {
  const zoneA = zoneKey(a.Zone);
  const zoneB = zoneKey(b.Zone);
  const zoneCmp = naturalCompare(zoneA, zoneB);
  if (zoneCmp !== 0) return zoneCmp;

  const skuA = skuKey(a.SKU);
  const skuB = skuKey(b.SKU);
  const skuCmp = naturalCompare(skuA, skuB);
  if (skuCmp !== 0) return skuCmp;

  return a.globalIndex - b.globalIndex;
}

function sortRecords(records: MergedRecord[], mode: FlipkartSortingMode): MergedRecord[] {
  if (mode === 'sku-zone') {
    return [...records].sort(compareSkuThenZone);
  } else if (mode === 'zone-sku') {
    return [...records].sort(compareZoneThenSku);
  }
  // mode === 'none'
  return [...records].sort((a, b) => a.globalIndex - b.globalIndex);
}

export async function processFlipkartPDFs(
  extractedData: { data: ExtractedPageData[]; srcBlob: ArrayBuffer; fileName: string }[],
  options: ProcessFlipkartOptions,
  onProgress: (msg: string, progress: number) => void
): Promise<ProcessFlipkartResult> {
  onProgress("Initializing Processing Engine...", 10);

  // Load all source PDFs once
  const srcDocs: PDFDocument[] = [];
  try {
    for (const file of extractedData) {
      srcDocs.push(await PDFDocument.load(file.srcBlob.slice(0)));
    }
  } catch (err: any) {
    console.error("Error loading PDF documents:", err);
    throw new Error(`Failed to load PDF documents: ${err.message || 'Unknown error'}`);
  }

  // Merge all page records across files into one flat list
  let allRecords: MergedRecord[] = [];
  let globalIndexCounter = 0;
  extractedData.forEach((file, idx) => {
    allRecords = allRecords.concat(
      file.data.map(d => ({ ...d, srcDocIdx: idx, fileName: file.fileName, globalIndex: globalIndexCounter++ }))
    );
  });

  // Split by qty
  const normalRecords  = allRecords.filter(r => r.qty === 1);
  const highQtyRecords = allRecords.filter(r => r.qty > 1);

  // Sort both groups with the same mode
  const sortedNormal   = sortRecords(normalRecords,  options.sortingMode);
  const sortedHighQty  = sortRecords(highQtyRecords, options.sortingMode);

  const generatedFiles: GeneratedFile[] = [];

  /**
   * Build a new PDF by embedding cropped pages in the given record order.
   * If isHighQty, stamp the [Qty N] annotation next to the SKU.
   */
  const buildPdf = async (records: MergedRecord[], isHighQty: boolean): Promise<Uint8Array | null> => {
    if (records.length === 0) return null;
    const doc = await PDFDocument.create();

    for (const rec of records) {
      const srcDoc = srcDocs[rec.srcDocIdx];
      const page   = srcDoc.getPage(rec.pageNum);
      const { width, height } = page.getSize();

      // Stamp [Qty N] annotation on High Qty pages
      if (isHighQty) {
        // Default to a safe spot if coordinates are missing
        const labelLeftX = (width <= 300) ? 0 : 178;
        let drawX = labelLeftX + 10;
        let drawY = rec.sku_y_start !== null ? rec.sku_y_start - 35 : height - 100;
        
        // If we found the original quantity number, place it exactly there!
        if (rec.bulk_x_start !== null && rec.bulk_y_start !== null) {
          drawX = rec.bulk_x_start - 15; // Shift slightly left to fit the "[Qty " prefix
          drawY = rec.bulk_y_start;
        }

        const text = `[Qty ${rec.qty}]`;
        const fontSize = 16;
        
        // Draw a white rectangle background to completely obscure the original black number
        page.drawRectangle({
          x: drawX - 2,
          y: drawY - 2,
          width: 60,
          height: 20,
          color: rgb(1, 1, 1),
        });

        page.drawText(text, {
          x: drawX,
          y: drawY,
          size: fontSize,
          color: rgb(0.8, 0, 0), // red so it stands out
        });
      }

      // Crop to the Flipkart label area
      const cropX      = 178;
      const cropWidth  = 240;
      const cropHeight = 385;

      let embeddedPage;
      if (width <= 300 && height <= 450) {
        // It's already cropped! Just embed it as is.
        embeddedPage = await doc.embedPage(page, {
          left: 0,
          right: width,
          bottom: 0,
          top: height,
        });
      } else {
        // Full page, apply cropping
        const cropY = height - cropHeight;
        embeddedPage = await doc.embedPage(page, {
          left:   cropX,
          right:  cropX + cropWidth,
          bottom: cropY,
          top:    height - 20,
        });
      }

      const newPage = doc.addPage([cropWidth, cropHeight]);
      newPage.drawPage(embeddedPage, { x: 0, y: 0, width: cropWidth, height: cropHeight });
    }

    return doc.save();
  };

  // ── Build main (Qty = 1) PDF ──
  onProgress("Building Main PDF...", 40);
  if (sortedNormal.length > 0) {
    const bytes = await buildPdf(sortedNormal, false);
    if (bytes) {
      let filename = 'cropped_labels.pdf';
      if (options.sortingMode === 'sku-zone')  filename = 'sortsku.pdf';
      if (options.sortingMode === 'zone-sku')  filename = 'sortzone.pdf';
      generatedFiles.push({ filename, blob: toBlob(bytes, 'application/pdf') });
    }
  }

  // ── Build High Qty PDF ──
  onProgress("Building High Qty PDF...", 70);
  if (sortedHighQty.length > 0) {
    const bytes = await buildPdf(sortedHighQty, true);
    if (bytes) {
      generatedFiles.push({ filename: 'highqty.pdf', blob: toBlob(bytes, 'application/pdf') });
    }
  }

  // ── If BOTH groups are empty (shouldn't happen) ──
  if (generatedFiles.length === 0 && allRecords.length > 0) {
    // Fallback: dump everything as-is
    const bytes = await buildPdf(allRecords, false);
    if (bytes) {
      generatedFiles.push({ filename: 'cropped_labels.pdf', blob: toBlob(bytes, 'application/pdf') });
    }
  }

  onProgress("Processing Complete", 100);

  return {
    totalLabels:    allRecords.length,
    higherQtyTotal: highQtyRecords.length,
    generatedFiles
  };
}
