import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import type * as pdfjsLibType from 'pdfjs-dist';

let pdfjsLib: typeof pdfjsLibType | null = null;

interface LabelInfo {
  srcDoc: PDFDocument;
  pageNum: number; // 1-indexed
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

export interface AmazonProcessOptions {
  printSkuId?: boolean;
  sortBySkuQty?: boolean;
}

interface ExtractedOrder {
  labels: LabelInfo[];
  skus: { sku: string; qty: string }[];
  hasInvoices: boolean;
}

export async function processAmazonPdf(
  files: File[],
  options: AmazonProcessOptions,
  onProgress: (msg: string, progress: number) => void
): Promise<{ blob: Blob, totalLabels: number, higherQtyTotal: number }> {

  if (!pdfjsLib) {
    pdfjsLib = await import('pdfjs-dist');
    if (typeof window !== 'undefined') {
      pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
    }
  }

  const finalDoc = await PDFDocument.create();
  const font = await finalDoc.embedFont(StandardFonts.HelveticaBold);
  let labelCount = 0;

  const totalFiles = files.length;
  let allOrders: ExtractedOrder[] = [];

  let currentOrder: ExtractedOrder = {
    labels: [],
    skus: [],
    hasInvoices: false
  };

  const flushCurrentOrder = () => {
    if (currentOrder.labels.length === 0) return;
    
    // push a copy to allOrders
    allOrders.push({
      labels: [...currentOrder.labels],
      skus: [...currentOrder.skus],
      hasInvoices: currentOrder.hasInvoices
    });

    currentOrder = {
      labels: [],
      skus: [],
      hasInvoices: false
    };
  };

  for (let fIdx = 0; fIdx < totalFiles; fIdx++) {
    const file = files[fIdx];
    onProgress(`Processing file ${fIdx + 1} of ${totalFiles}...`, 20 + (fIdx / totalFiles) * 20);

    const arrayBuffer = await file.arrayBuffer();

    const arrayBufferForPdfJs = arrayBuffer.slice(0);
    const loadingTask = pdfjsLib.getDocument({ data: arrayBufferForPdfJs });
    const pdfDocJs = await loadingTask.promise;

    const srcDoc = await PDFDocument.load(arrayBuffer);

    for (let pageNum = 1; pageNum <= pdfDocJs.numPages; pageNum++) {
      onProgress(`Analyzing Page Layouts (${pageNum}/${pdfDocJs.numPages})...`, 40 + (pageNum / pdfDocJs.numPages) * 30);

      const pageJs = await pdfDocJs.getPage(pageNum);
      const textContent = await pageJs.getTextContent();
      const items = textContent.items.map((item: any) => item.str);
      const text = items.join(' ').toLowerCase();

      const isInvoice = text.includes("tax invoice") ||
        text.includes("gstin") ||
        text.includes("retail invoice") ||
        text.includes("sold by") ||
        text.includes("bill to");

      if (isInvoice) {
        currentOrder.hasInvoices = true;
        
        for (let j = 0; j < items.length; j++) {
          // Join the next 5 items to catch split SKUs
          const strWindow = items.slice(j, j + 5).join(' ');
          const match = strWindow.match(/([A-Z0-9]{10})\s*\(\s*\|\s*(.+?)\s*\)/) || strWindow.match(/([A-Z0-9]{10})\s*\(\s*(.+?)\s*\)/);
          
          // Only proceed if the ASIN actually starts in THIS item
          // to prevent duplicate matches in the sliding window
          if (match && items[j].includes(match[1])) {
            let sku = match[2].trim();
            // Remove leading pipe character if it was captured
            if (sku.startsWith('|')) {
              sku = sku.substring(1).trim();
            }
            
            let qty = "1";
            
            // Find quantity by looking ahead
            for (let k = j + 1; k < Math.min(j + 30, items.length); k++) {
              if (items[k].includes('₹') || /^\d+\.\d{2}$/.test(items[k])) {
                // The qty is usually a standalone number shortly after the price
                for (let m = k + 1; m < Math.min(k + 6, items.length); m++) {
                  if (/^\d+$/.test(items[m].trim()) && items[m].trim().length > 0) {
                    qty = items[m].trim();
                    break;
                  }
                }
                break;
              }
            }
            currentOrder.skus.push({ sku, qty });
          }
        }
        continue;
      }

      // It's a Label. Flush the previous order immediately to prevent desyncs
      // if an order was missing an invoice!
      if (currentOrder.labels.length > 0) {
        flushCurrentOrder();
      }

      const opList = await pageJs.getOperatorList();
      let minX = Infinity, minY = Infinity;
      let maxX = -Infinity, maxY = -Infinity;

      for (let j = 0; j < opList.fnArray.length; j++) {
        const fn = opList.fnArray[j];
        const args = opList.argsArray[j];

        if (fn === pdfjsLib.OPS.transform) {
          const [a, b, c, d, e, f] = args;
          const x0 = e;
          const y0 = f;
          const x1 = e + a;
          const y1 = f + d;

          const left = Math.min(x0, x1);
          const right = Math.max(x0, x1);
          const bottom = Math.min(y0, y1);
          const top = Math.max(y0, y1);

          if (right - left > 10 && top - bottom > 10) {
            minX = Math.min(minX, left);
            minY = Math.min(minY, bottom);
            maxX = Math.max(maxX, right);
            maxY = Math.max(maxY, top);
          }
        }
      }

      const viewport = pageJs.getViewport({ scale: 1 });
      const pw = viewport.width;
      const ph = viewport.height;

      if (minX === Infinity || maxX === -Infinity || minX >= maxX || minY >= maxY) {
        minX = 10;
        minY = 10;
        maxX = pw - 10;
        maxY = ph - 10;
      } else {
        minX = Math.max(0, minX - 15);
        minY = Math.max(0, minY - 15);
        maxX = Math.min(pw, maxX + 15);
        maxY = Math.min(ph, maxY + 15);
      }

      currentOrder.labels.push({ srcDoc, pageNum, minX, minY, maxX, maxY });
    }
  }

  flushCurrentOrder();

  if (allOrders.length === 0) {
    throw new Error("No labels found to extract.");
  }

  // Sorting Logic
  if (options.sortBySkuQty) {
    allOrders.sort((a, b) => {
      const getOrderQty = (order: ExtractedOrder) => {
        if (order.skus.length === 0) return 1;
        return Math.max(...order.skus.map(s => parseInt(s.qty, 10) || 1));
      };
      
      const qtyA = getOrderQty(a);
      const qtyB = getOrderQty(b);

      // Qty > 1 goes to the end
      if (qtyA === 1 && qtyB > 1) return -1;
      if (qtyA > 1 && qtyB === 1) return 1;

      // Group by SKU alphabetically
      const skuA = a.skus.map(s => s.sku).join('').toLowerCase();
      const skuB = b.skus.map(s => s.sku).join('').toLowerCase();
      return skuA.localeCompare(skuB);
    });
  }

  // Render Logic
  let higherQtyTotal = 0;
  const shouldPrintSku = options.printSkuId !== false;

  for (let i = 0; i < allOrders.length; i++) {
    const order = allOrders[i];
    onProgress("Building PDF...", 70 + (i / allOrders.length) * 20);

    const isHighQty = order.skus.some(s => (parseInt(s.qty, 10) || 1) > 1);
    if (isHighQty) {
      higherQtyTotal += order.labels.length;
    }

    let skuText = "";
    if (order.skus.length > 0) {
      skuText = order.skus.map(s => `( ${s.sku} ) (Qty: ${s.qty})`).join(' | ');
    }

    for (const label of order.labels) {
      const [copiedPage] = await finalDoc.copyPages(label.srcDoc, [label.pageNum - 1]);
      let { minX, minY, maxX, maxY } = label;

      if (skuText && shouldPrintSku) {
        const fontSize = 14;
        const labelHeight = label.maxY - label.minY;
        const labelWidth = label.maxX - label.minX;
        
        const drawY = label.minY + (labelHeight * 0.203);
        const drawX = label.minX + Math.max(15, labelWidth * 0.035);

        maxX = Math.max(maxX, drawX + font.widthOfTextAtSize(skuText, fontSize) + 10);

        copiedPage.drawText(skuText, {
          x: drawX,
          y: drawY,
          size: fontSize,
          font: font,
          color: rgb(0, 0, 0),
        });
      }

      copiedPage.setCropBox(minX, minY, maxX - minX, maxY - minY);
      finalDoc.addPage(copiedPage);
      labelCount++;
    }
  }

  onProgress("Preparing Download...", 95);
  const pdfBytes = await finalDoc.save();
  const blob = new Blob([pdfBytes as any], { type: "application/pdf" });

  return { blob, totalLabels: labelCount, higherQtyTotal };
}
