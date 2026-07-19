"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import DeskScene from "./DeskScene";

const SESSION_KEY = "sk-intro-played";
const EASE = [0.16, 1, 0.3, 1] as const;

type Stage = "logo" | "room-in" | "boot" | "app" | "reel" | "exit" | "done";

export default function IntroSequence({ children }: { children: React.ReactNode }) {
  const [stage, setStage] = useState<Stage>("logo");
  const [skip, setSkip] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const played = sessionStorage.getItem(SESSION_KEY);
      setSkip(played === "1");
    } catch {
      setSkip(false);
    }
  }, []);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {}
    setStage("done");
  }, []);

  const startEditing = useCallback(() => {
    setStage("room-in");
    window.setTimeout(() => setStage("boot"), 900);
    window.setTimeout(() => setStage("app"), 2000);
    window.setTimeout(() => setStage("reel"), 3100);
    window.setTimeout(() => setStage("exit"), 7400);
    window.setTimeout(() => finish(), 8200);
  }, [finish]);

  // Still resolving sessionStorage — render nothing to avoid a flash.
  if (skip === null) return null;

  if (skip || stage === "done") return <>{children}</>;

  return (
    <>
      <AnimatePresence>
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] bg-[var(--color-charcoal)] text-[var(--color-warmwhite)]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <AnimatePresence mode="wait">
              {stage === "logo" && (
                <motion.div
                  key="logo"
                  className="relative flex h-full w-full flex-col items-center justify-center px-6"
                  exit={{ opacity: 0, transition: { duration: 0.6, ease: EASE } }}
                >
                  <AmbientGlow />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: EASE }}
                    className="font-display text-6xl sm:text-7xl font-extrabold tracking-tight"
                  >
                    S<span className="text-gradient-orange">K</span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
                    className="mt-6 text-center"
                  >
                    <p className="font-display text-2xl sm:text-3xl font-semibold">
                      P. Senthil Kumar
                    </p>
                    <p className="mt-2 font-mono-tc text-[11px] sm:text-xs uppercase text-[var(--color-fog)]">
                      Video Editor · AI Content Creator
                    </p>
                  </motion.div>

                  <motion.button
                    type="button"
                    onClick={startEditing}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: EASE, delay: 1.15 }}
                    className="group relative mt-12 inline-flex items-center gap-2 rounded-full border border-[var(--color-orange)]/60 px-7 py-3 font-mono-tc text-xs uppercase tracking-[0.2em] text-[var(--color-warmwhite)] transition-transform duration-300 hover:scale-105"
                  >
                    <span className="absolute inset-0 rounded-full bg-[var(--color-orange)]/10 blur-md transition-opacity group-hover:opacity-100" />
                    <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[var(--color-orange)] text-[var(--color-charcoal)]">
                      ▶
                    </span>
                    <span className="relative">Start Editing</span>
                  </motion.button>
                </motion.div>
              )}

              {stage !== "logo" && (
                <motion.div
                  key="room"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.9, ease: EASE } }}
                  transition={{ duration: 1, ease: EASE }}
                  className="relative flex h-full w-full items-center justify-center px-6"
                >
                  <AmbientGlow />
                  <div className="w-full max-w-2xl">
                    <DeskScene
                      monitorOn={stage !== "room-in"}
                      stage={
                        stage === "room-in"
                          ? "off"
                          : stage === "boot"
                          ? "boot"
                          : stage === "app"
                          ? "app"
                          : "reel"
                      }
                      autoPlayWhenVisible={false}
                    />
                  </div>

                  {(stage === "reel" || stage === "exit") && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                      className="absolute bottom-10 font-mono-tc text-[10px] uppercase tracking-[0.3em] text-[var(--color-fog)]"
                    >
                      Rendering showreel — 00:00:04:12
                    </motion.p>
                  )}
                </motion.div>
              )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

function AmbientGlow() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-orange)_16%,transparent),transparent_70%)] blur-3xl" />
    </div>
  );
}
