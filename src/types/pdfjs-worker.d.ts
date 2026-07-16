// pdfjs-dist ships its worker build without a TypeScript declaration file.
// This shim silences the TS(7016) "implicitly has 'any' type" error when
// we import WorkerMessageHandler directly for the bundled-worker approach.
declare module 'pdfjs-dist/build/pdf.worker.mjs' {
  import type { WorkerMessageHandler as WMH } from 'pdfjs-dist';
  export const WorkerMessageHandler: WMH;
}
