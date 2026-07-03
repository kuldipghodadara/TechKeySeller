import { Crop } from "lucide-react";

interface ProcessTriggerButtonProps {
  onClick: () => void;
  disabled: boolean;
  label: string;
}

export default function ProcessTriggerButton({ onClick, disabled, label }: ProcessTriggerButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-lg hover:shadow-blue-500/25 disabled:from-slate-200 disabled:to-slate-300 disabled:shadow-none text-white py-4 rounded-2xl text-lg font-bold flex items-center justify-center gap-3 transition-all cursor-pointer"
    >
      <Crop size={22} />
      {label}
    </button>
  );
}
