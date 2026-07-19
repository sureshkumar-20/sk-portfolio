"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import DeskScene from "./DeskScene";
import MagneticButton from "./MagneticButton";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[var(--color-warmwhite)] pt-28 pb-16 sm:pt-24"
    >
      <AmbientBackdrop />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-10">
        {/* LEFT */}
        <motion.div style={{ opacity }} className="order-2 lg:order-1">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="font-mono-tc text-[11px] uppercase text-[var(--color-orange-deep)]"
          >
            00:00:00:01 — Now recording
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="mt-4 font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-[var(--color-ink)] sm:text-6xl lg:text-[3.6rem]"
          >
            Hi, I&rsquo;m
            <br />
            P. Senthil <span className="text-gradient-orange">Kumar</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="mt-4 flex flex-wrap gap-2 font-display text-lg font-semibold text-[var(--color-ink)]/70 sm:text-xl"
          >
            <span>Video Editor</span>
            <span className="text-[var(--color-orange)]">·</span>
            <span>AI Content Creator</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
            className="mt-6 max-w-md font-display text-xl font-semibold text-[var(--color-ink)]"
          >
            Turning ideas into cinematic stories that engage, inspire &amp; convert.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
            className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--color-ink)]/65"
          >
            Creative video editor with 1+ year of experience producing promotional
            videos, commercials, YouTube content, social media campaigns,
            AI-assisted content and wedding films.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <MagneticButton href="#showreel" variant="solid">
              ▶ Watch Showreel
            </MagneticButton>
            <MagneticButton href="#work" variant="outline">
              💼 View Projects
            </MagneticButton>
            <MagneticButton href="#contact" variant="outline">
              📩 Hire Me
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          style={{ y }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          className="order-1 lg:order-2"
          id="showreel"
        >
          <DeskScene />
        </motion.div>
      </div>

      <ScrollCue />
    </section>
  );
}

function AmbientBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-orange)_14%,transparent),transparent_70%)] blur-3xl" />
      <div className="absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-orange)_10%,transparent),transparent_70%)] blur-3xl" />
    </div>
  );
}

function ScrollCue() {
  return (
    <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
      <span className="font-mono-tc text-[10px] uppercase text-[var(--color-ink)]/40">Scroll</span>
      <span className="h-8 w-px animate-[float-y_2s_ease-in-out_infinite] bg-[var(--color-ink)]/25" />
    </div>
  );
}
