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
      className="w-full text-white py-4 rounded-2xl text-lg font-bold flex items-center justify-center gap-3 transition-all cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
      style={{ background: disabled ? '' : 'linear-gradient(to right, #2563eb, #4f46e5)', boxShadow: disabled ? 'none' : '0 10px 15px -3px rgba(37, 99, 235, 0.25)' }}
    >
      <Crop size={22} />
      {label}
    </button>
  );
}
