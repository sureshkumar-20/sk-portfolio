import SectionReveal from "./SectionReveal";

const STEPS = [
  {
    time: "00:00",
    title: "Discover",
    copy: "Understand the brief, audience and platform before a single clip is touched.",
  },
  {
    time: "00:20",
    title: "Assemble",
    copy: "Build the rough cut — pacing and story structure locked first, polish later.",
  },
  {
    time: "01:10",
    title: "Refine",
    copy: "Colour grade, sound design, motion graphics and AI-assisted enhancements layered in.",
  },
  {
    time: "01:45",
    title: "Deliver",
    copy: "Export in every format the platform needs, on time, every time.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="relative bg-[var(--color-warmwhite)] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionReveal>
          <p className="font-mono-tc text-[11px] uppercase text-[var(--color-orange-deep)]">
            00:02:00:00 — On the timeline
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[var(--color-ink)] sm:text-5xl">
            How a project gets cut
          </h2>
        </SectionReveal>

        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-[22px] hidden h-px bg-[var(--color-cream-line)] sm:block" />
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-4 sm:gap-6">
            {STEPS.map((step, i) => (
              <SectionReveal key={step.title} delay={i * 0.1}>
                <div className="relative">
                  <div className="flex items-center gap-3 sm:block">
                    <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-ink)] font-mono-tc text-[10px] text-[var(--color-warmwhite)]">
                      {step.time}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[var(--color-ink)] sm:mt-5">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink)]/60 sm:mt-3">
                    {step.copy}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
