"use client";

import { useCountUp } from "@/lib/useCountUp";
import SectionReveal from "./SectionReveal";

const STATS: { end: number; suffix: string; label: string; isText?: boolean }[] = [
  { end: 1, suffix: "+", label: "Years Experience" },
  { end: 100, suffix: "+", label: "Projects Delivered" },
  { end: 25, suffix: "+", label: "Happy Clients" },
  { end: 10, suffix: "M+", label: "Views Generated" },
];

export default function StatsSection() {
  return (
    <section
      aria-label="Track record"
      className="relative bg-[var(--color-charcoal)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionReveal>
          <p className="font-mono-tc text-center text-[11px] uppercase text-[var(--color-orange)]">
            00:00:00:00 — Timecode of a career
          </p>
        </SectionReveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {STATS.map((stat, i) => (
            <SectionReveal key={stat.label} delay={i * 0.08}>
              <StatCard {...stat} />
            </SectionReveal>
          ))}
          <SectionReveal delay={STATS.length * 0.08} className="col-span-2 sm:col-span-1">
            <div className="group flex h-full flex-col justify-center rounded-2xl glass-dark px-5 py-7 text-center transition-transform duration-300 hover:-translate-y-1">
              <span className="font-display text-3xl font-bold text-gradient-orange">AI</span>
              <span className="mt-2 font-mono-tc text-[10px] uppercase text-[var(--color-fog)]">
                Creative Workflow
              </span>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  end,
  suffix,
  label,
}: {
  end: number;
  suffix: string;
  label: string;
}) {
  const { ref, value } = useCountUp(end);
  return (
    <div
      ref={ref}
      className="group flex h-full flex-col justify-center rounded-2xl glass-dark px-5 py-7 text-center transition-transform duration-300 hover:-translate-y-1"
    >
      <span className="font-display text-3xl font-bold text-[var(--color-warmwhite)] sm:text-4xl">
        {value}
        <span className="text-gradient-orange">{suffix}</span>
      </span>
      <span className="mt-2 font-mono-tc text-[10px] uppercase text-[var(--color-fog)]">
        {label}
      </span>
    </div>
  );
}
