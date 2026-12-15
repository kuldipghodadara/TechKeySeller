import { Info } from "lucide-react";
import { APP_NAME } from "./content";

export default function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <p
      className={`flex gap-2 items-start text-xs sm:text-sm text-slate-500 leading-relaxed ${className}`}
    >
      <Info size={16} className="shrink-0 mt-0.5 text-slate-400" aria-hidden />
      <span>
        {`${APP_NAME} is an independent app made by labelprime. It is not affiliated with, endorsed by or sponsored by Meesho. "Meesho" is a trademark of its owner and is used only to describe what the app works with.`}
      </span>
    </p>
  );
}
