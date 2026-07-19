import SectionReveal from "./SectionReveal";
import MagneticButton from "./MagneticButton";

export default function ContactCTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[var(--color-charcoal)] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-orange)_18%,transparent),transparent_70%)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <SectionReveal>
          <p className="font-mono-tc text-[11px] uppercase text-[var(--color-orange)]">
            00:03:30:00 — Final cut
          </p>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <h2 className="mt-6 font-display text-4xl font-bold leading-tight text-[var(--color-warmwhite)] sm:text-5xl">
            Got a story worth telling?
          </h2>
        </SectionReveal>

        <SectionReveal delay={0.2}>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-[var(--color-fog)]">
            Tell me about your project and I&rsquo;ll get back within a day with
            ideas, timeline and a quote.
          </p>
        </SectionReveal>

        <SectionReveal delay={0.3}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton href="mailto:hello@senthilkumar.design" variant="solid">
              📩 hello@senthilkumar.design
            </MagneticButton>
            <MagneticButton href="#work" variant="ghost">
              💼 See the work first
            </MagneticButton>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
