interface ProcessFlowStep {
  title: string;
  description: string;
  /** Full Tailwind classes for the numbered badge's background/text color. */
  badgeClassName?: string;
}

interface ProcessFlowStepsProps {
  steps: ProcessFlowStep[];
}

export default function ProcessFlowSteps({ steps }: ProcessFlowStepsProps) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {steps.map((step, idx) => (
        <div
          key={idx}
          className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm flex gap-4 items-start"
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg shrink-0 ${step.badgeClassName ?? "bg-blue-600/10 text-blue-600"}`}
          >
            {idx + 1}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-1">{step.title}</h3>
            <p className="text-sm text-slate-500 font-medium">{step.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
