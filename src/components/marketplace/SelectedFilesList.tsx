import { FileText, Trash2 } from "lucide-react";

interface SelectedFilesListProps {
  files: File[];
  onRemove: (index: number) => void;
  heading?: string;
}

export default function SelectedFilesList({
  files,
  onRemove,
  heading = "Selected Documents",
}: SelectedFilesListProps) {
  if (files.length === 0) return null;

  return (
    <div className="space-y-3">
      <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-2">
        <FileText size={16} className="text-blue-600" />
        {heading} ({files.length})
      </h4>
      <div className="max-h-60 overflow-y-auto divide-y divide-slate-100 border border-slate-100 rounded-xl">
        {files.map((file, idx) => (
          <div key={idx} className="flex items-center justify-between p-3.5 bg-slate-50/50">
            <div className="flex items-center gap-3 min-w-0">
              <FileText size={18} className="text-slate-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-700 truncate">{file.name}</p>
                <p className="text-xs text-slate-400 font-medium">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove(idx);
              }}
              className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
