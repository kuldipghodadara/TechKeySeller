import Disclaimer from "./Disclaimer";
import { LAST_UPDATED } from "./content";

export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-10 sm:py-12">
      <header className="text-center space-y-3">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">{title}</h1>
        <p className="text-slate-500 font-medium">Last updated: {LAST_UPDATED}</p>
      </header>
      <article className="bg-white border border-slate-200/80 p-6 sm:p-12 rounded-[2.5rem] shadow-sm space-y-8 text-slate-600 leading-relaxed">
        <div className="text-slate-700">{intro}</div>
        {children}
      </article>
      <Disclaimer />
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

export function List({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc pl-6 space-y-2">{children}</ul>;
}
