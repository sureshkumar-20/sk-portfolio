import SectionReveal from "./SectionReveal";

export default function Manifesto() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-charcoal)] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-72 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-orange)_12%,transparent),transparent_70%)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <SectionReveal>
          <p className="font-mono-tc text-[11px] uppercase text-[var(--color-orange)]">
            00:00:12:30 — Director&rsquo;s note
          </p>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <h2 className="mt-6 font-display text-4xl font-bold leading-tight text-[var(--color-warmwhite)] sm:text-5xl">
            I don&rsquo;t just edit videos.
            <br />
            <span className="text-gradient-orange">I craft experiences.</span>
          </h2>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-[var(--color-fog)]">
            Every cut, transition and colour grade is a decision made in service
            of a story — paced for attention, framed for emotion, and built to
            make a viewer stay until the last frame.
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}
