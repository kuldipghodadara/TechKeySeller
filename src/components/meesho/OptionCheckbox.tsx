import { Check } from "lucide-react";

interface OptionCheckboxProps {
  label: string | React.ReactNode;
  checked: boolean;
  /** Whether the user is allowed to use this option. Defaults to always allowed. */
  allowed?: boolean;
  /** Show a "LOCKED" badge on the right when not allowed. */
  showLockedBadge?: boolean;
  onToggle: () => void;
  /** Called when the option is clicked while not allowed (e.g. show an upgrade prompt). */
  onLockedClick?: () => void;
  className?: string;
}

export default function OptionCheckbox({
  label,
  checked,
  allowed = true,
  showLockedBadge = false,
  onToggle,
  onLockedClick,
  className = "",
}: OptionCheckboxProps) {
  const isChecked = checked && allowed;

  return (
    <label
      className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${!allowed
        ? "bg-slate-50 border-slate-200 cursor-not-allowed"
        : "cursor-pointer " + (isChecked ? "bg-slate-100 border-slate-300 shadow-sm" : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50")
        } ${className}`}
      style={{ opacity: !allowed ? 0.4 : 1 }}
      onClick={(e) => {
        if (!allowed) {
          e.preventDefault();
          onLockedClick?.();
        }
      }}
    >
      <input
        type="checkbox"
        className="hidden"
        checked={isChecked}
        disabled={!allowed}
        onChange={() => {
          if (allowed) onToggle();
        }}
      />
      <div
        className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${!allowed ? "bg-slate-200 border-slate-300" : isChecked ? "bg-slate-800 border-slate-800" : "border-slate-300"
          }`}
      >
        {isChecked && <Check size={14} className="text-white" />}
      </div>
      <div
        className={`text-sm font-medium truncate ${!allowed ? "text-slate-500" : isChecked ? "text-slate-800" : "text-slate-600"
          }`}
      >
        {label}
      </div>
      {showLockedBadge && !allowed ? (
        <span className="ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded-sm bg-slate-200 text-slate-600 shrink-0">
          LOCKED
        </span>
      ) : null}
    </label>
  );
}
