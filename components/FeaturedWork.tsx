import SectionReveal from "./SectionReveal";

const PROJECTS = [
  {
    code: "01",
    title: "Modern Computers — Commercial Ad",
    tag: "Brand Commercial",
    gradient: "linear-gradient(135deg,#2a2118,#3a2a1a 45%,#e8672b 130%)",
  },
  {
    code: "02",
    title: "Netflix Tech — Corporate Story",
    tag: "Corporate Video",
    gradient: "linear-gradient(135deg,#181c22,#22303c 45%,#ff8c42 135%)",
  },
  {
    code: "03",
    title: "AI Generated Campaign",
    tag: "AI-Assisted Content",
    gradient: "linear-gradient(135deg,#20181f,#33222c 45%,#ffb27a 135%)",
  },
  {
    code: "04",
    title: "Golden Hour — Wedding Film",
    tag: "Wedding Film",
    gradient: "linear-gradient(135deg,#241a12,#3d2a1a 45%,#e8672b 140%)",
  },
];

export default function FeaturedWork() {
  return (
    <section id="work" className="relative bg-[var(--color-warmwhite)] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionReveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-tc text-[11px] uppercase text-[var(--color-orange-deep)]">
              00:01:04:00 — Selected cuts
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[var(--color-ink)] sm:text-5xl">
              Featured Work
            </h2>
          </div>
          <p className="max-w-xs text-sm text-[var(--color-ink)]/60">
            A handful of recent edits — commercials, corporate stories, AI-assisted
            content and film.
          </p>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <SectionReveal key={project.code} delay={i * 0.08}>
              <article
                className="group relative aspect-[16/10] overflow-hidden rounded-2xl shadow-[0_20px_50px_-25px_rgba(20,19,16,0.4)] transition-transform duration-500 ease-out hover:-translate-y-2"
                style={{ background: project.gradient }}
              >
                <div className="absolute inset-0 bg-black/10 transition-opacity duration-500 group-hover:bg-black/25" />

                <div className="absolute left-5 top-5 font-mono-tc text-xs text-white/70">
                  {project.code}
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full glass text-lg text-white transition-transform duration-500 group-hover:scale-110">
                    ▶
                  </span>
                </div>

                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono-tc text-[10px] uppercase text-white/70">
                      {project.tag}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
