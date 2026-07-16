import { CheckCircle2, FileDown, RefreshCw } from "lucide-react";

interface CompletedStat {
  label: string;
  value: string;
}

interface CompletedPanelProps {
  title: string;
  description: string;
  stats: CompletedStat[];
  onDownload: () => void;
  onReset: () => void;
  downloadLabel: string;
  resetLabel: string;
}

export default function CompletedPanel({
  title,
  description,
  stats,
  onDownload,
  onReset,
  downloadLabel,
  resetLabel,
}: CompletedPanelProps) {
  return (
    <div className="py-10 flex flex-col items-center justify-center text-center space-y-8">
      <div className="w-20 h-20 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shadow-sm border border-blue-200">
        <CheckCircle2 size={42} />
      </div>

      <div className="space-y-2">
        <h3 className="text-2xl font-extrabold text-slate-900">{title}</h3>
        <p className="text-slate-500 font-medium">{description}</p>
      </div>

      {/* Success Stats Card */}
      <div className="grid grid-cols-2 gap-4 w-full max-w-sm bg-slate-50 border border-slate-100 rounded-2xl p-4">
        {stats.map((stat, idx) => (
          <div key={idx} className={`text-center p-2 ${idx > 0 ? "border-l border-slate-200" : ""}`}>
            <p className="text-xs text-slate-400 font-semibold uppercase">{stat.label}</p>
            <p className="text-2xl font-extrabold text-slate-800">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md pt-2">
        <button
          onClick={onDownload}
          className="flex-1 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-all text-base"
          style={{ background: 'linear-gradient(to right, #2563eb, #4f46e5)', boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.25)' }}
        >
          <FileDown size={20} />
          {downloadLabel}
        </button>
        <button
          onClick={onReset}
          className="px-6 py-4 bg-white border border-slate-200 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700 text-slate-600 font-bold rounded-2xl flex items-center justify-center gap-2 cursor-pointer transition-colors text-sm"
        >
          <RefreshCw size={16} />
          {resetLabel}
        </button>
      </div>
    </div>
  );
}
