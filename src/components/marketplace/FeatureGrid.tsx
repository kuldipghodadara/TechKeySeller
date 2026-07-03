interface FeatureGridItem {
  title: string;
  desc: string;
  feature: string;
}

interface FeatureGridProps {
  features: FeatureGridItem[];
  onFeatureClick: (item: FeatureGridItem) => void;
  sectionLabel?: string;
  heading?: string;
}

export default function FeatureGrid({
  features,
  onFeatureClick,
  sectionLabel = "Features",
  heading = "our new features we build great.",
}: FeatureGridProps) {
  return (
    <section className="space-y-10 pt-8 border-t border-slate-100">
      <div className="text-center space-y-3">
        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
          {sectionLabel}
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
          {heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((item, idx) => {
          const isAmber = idx % 2 === 1;
          return (
            <div
              key={idx}
              onClick={() => onFeatureClick(item)}
              className={`bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between cursor-pointer hover:shadow-md transition-all group ${isAmber ? "hover:border-amber-500/30" : "hover:border-blue-500/30"}`}
            >
              <div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold mb-4 group-hover:scale-110 transition-transform ${isAmber ? "bg-amber-500/10 text-amber-600" : "bg-blue-500/10 text-blue-600"}`}>
                  {idx + 1}
                </div>
                <h3 className={`font-bold text-slate-900 mb-2 text-base leading-tight transition-colors ${isAmber ? "group-hover:text-amber-600" : "group-hover:text-blue-600"}`}>
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
