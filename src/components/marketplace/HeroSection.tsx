"use client";

import { motion } from "framer-motion";

interface HeroSectionProps {
  kicker: string;
  title: string;
  description: string;
  /** Full Tailwind classes for the kicker pill's background/border/text color. */
  kickerClassName?: string;
}

export default function HeroSection({
  kicker,
  title,
  description,
  kickerClassName = "bg-blue-500/10 border border-blue-500/20 text-blue-600",
}: HeroSectionProps) {
  return (
    <section className="text-center space-y-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${kickerClassName}`}
      >
        {kicker}
      </motion.div>
      <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
        {title}
      </h1>
      <p className="text-base sm:text-lg text-slate-600 font-medium max-w-2xl mx-auto">
        {description}
      </p>
    </section>
  );
}
