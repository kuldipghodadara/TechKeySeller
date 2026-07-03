import { Upload } from "lucide-react";

interface PdfDropzoneProps {
  isDragActive: boolean;
  onDragEnter: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onClick: () => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onFileInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function PdfDropzone({
  isDragActive,
  onDragEnter,
  onDragOver,
  onDragLeave,
  onDrop,
  onClick,
  fileInputRef,
  onFileInputChange,
}: PdfDropzoneProps) {
  return (
    <div
      onDragEnter={onDragEnter}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onClick={onClick}
      className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center gap-4 ${isDragActive
        ? "border-blue-500 bg-blue-500/5 scale-[0.99]"
        : "border-slate-300 hover:border-blue-500 hover:bg-slate-50"
        }`}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={onFileInputChange}
        accept="application/pdf"
        multiple
        className="hidden"
      />

      <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center shadow-inner">
        <Upload size={28} />
      </div>

      <div className="space-y-1">
        <p className="text-base font-bold text-slate-800">
          Drag & drop your PDF label files here
        </p>
        <p className="text-sm text-slate-400 font-medium">
          or click to browse your local device
        </p>
      </div>

      <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200/60 px-3 py-1 rounded-full">
        Supports multiple PDF documents
      </span>
    </div>
  );
}
