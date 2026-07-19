"use client";

import { useEffect, useRef, useState } from "react";

type DeskSceneProps = {
  /** When true, the monitor is off (used during the intro boot sequence). */
  monitorOn?: boolean;
  /** Playback stage inside the monitor: "off" | "boot" | "app" | "reel" */
  stage?: "off" | "boot" | "app" | "reel";
  className?: string;
  /** Lazily start the reel video only once this scene is visible. */
  autoPlayWhenVisible?: boolean;
};

/**
 * A stylised, entirely CSS/SVG-drawn creative workspace: monitor, laptop,
 * camera, mug, mechanical keyboard, mouse, desk lamp, headphones and plants
 * on a warm wooden desk. No stock photography is used anywhere.
 */
export default function DeskScene({
  monitorOn = true,
  stage = "reel",
  className = "",
  autoPlayWhenVisible = true,
}: DeskSceneProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!autoPlayWhenVisible || !wrapRef.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 }
    );
    obs.observe(wrapRef.current);
    return () => obs.disconnect();
  }, [autoPlayWhenVisible]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (stage === "reel" && (inView || !autoPlayWhenVisible)) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [inView, stage, autoPlayWhenVisible]);

  return (
    <div
      ref={wrapRef}
      className={`relative w-full aspect-[4/3] select-none ${className}`}
      aria-hidden="true"
    >
      {/* ambient desk glow */}
      <div className="absolute -inset-10 rounded-[3rem] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-orange)_18%,transparent),transparent_75%)] blur-2xl" />

      {/* desk surface */}
      <div className="absolute bottom-0 left-0 right-0 h-[26%] rounded-b-[1.75rem] bg-[linear-gradient(180deg,#3b2a1c_0%,#2a1d13_100%)]">
        <div className="absolute inset-x-0 top-0 h-[3px] bg-[linear-gradient(90deg,transparent,color-mix(in_srgb,var(--color-orange)_55%,transparent),transparent)]" />
        <div className="absolute inset-0 opacity-20 [background:repeating-linear-gradient(90deg,rgba(0,0,0,0.25)_0px,rgba(0,0,0,0.25)_1px,transparent_1px,transparent_26px)]" />
      </div>

      {/* plants */}
      <Plant className="absolute left-[2%] bottom-[22%] w-[11%]" />
      <Plant className="absolute right-[3%] bottom-[22%] w-[9%]" flip />

      {/* desk lamp */}
      <div className="absolute right-[6%] bottom-[24%] w-[16%] origin-bottom">
        <div className="relative mx-auto h-[46%] w-[6px] bg-[#3a3a38] rounded-full" />
        <div
          className="mx-auto h-[10px] w-[70%] rounded-full bg-[#c7c4bb]"
          style={{ transform: "rotate(-18deg)" }}
        />
        <div
          className="relative mx-auto -mt-1 h-[16px] w-[46%] rounded-t-full"
          style={{
            background: "linear-gradient(180deg,#e7e3d8,#c7c4bb)",
            transform: "rotate(-18deg) translateX(10px)",
          }}
        >
          <div className="absolute inset-0 rounded-t-full bg-[var(--color-orange)] opacity-70 blur-[6px]" />
        </div>
        <div className="absolute -top-6 right-2 h-16 w-16 rounded-full bg-[var(--color-orange)] opacity-25 blur-2xl" />
      </div>

      {/* monitor */}
      <div className="absolute left-1/2 bottom-[22%] w-[58%] -translate-x-1/2">
        <div className="relative rounded-lg border border-[#3a3733] bg-[#111009] p-[6px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-black">
            {monitorOn ? (
              <MonitorContent stage={stage} videoRef={videoRef} />
            ) : (
              <div className="absolute inset-0 bg-black" />
            )}
          </div>
        </div>
        {/* stand */}
        <div className="mx-auto h-[10%] w-[8%] bg-[#26241f]" />
        <div className="mx-auto h-[6%] w-[30%] rounded-full bg-[#1c1a16]" />
      </div>

      {/* laptop */}
      <div className="absolute left-[6%] bottom-[20%] w-[26%]">
        <div className="rounded-t-md border border-[#3a3733] bg-[#131210] p-[3px]">
          <div className="aspect-[16/10] w-full rounded-[3px] bg-[linear-gradient(160deg,#1c1a2b,#100f16)]">
            <div className="h-full w-full opacity-70 [background:repeating-linear-gradient(180deg,transparent,transparent_6px,rgba(255,140,66,0.12)_6px,rgba(255,140,66,0.12)_7px)]" />
          </div>
        </div>
        <div className="h-[8px] rounded-b-md bg-[#c9c6bb]" />
      </div>

      {/* camera */}
      <div className="absolute left-[1%] bottom-[24%] w-[10%]">
        <div className="relative aspect-square rounded-full bg-[#1b1a17] shadow-inner">
          <div className="absolute inset-[18%] rounded-full bg-[#0c0b09]" />
          <div className="absolute inset-[30%] rounded-full bg-[radial-gradient(circle_at_35%_35%,#3a3a3a,#0a0a0a_70%)]" />
        </div>
        <div className="mx-auto -mt-1 h-[22%] w-[70%] rounded-sm bg-[#26241f]" />
      </div>

      {/* keyboard + mouse */}
      <div className="absolute left-[34%] bottom-[10.5%] w-[30%] rotate-[-1deg]">
        <div className="grid grid-cols-10 gap-[3px] rounded-md bg-[#1c1a16] p-2 shadow-lg">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-[2px] bg-[#2c2924]" />
          ))}
        </div>
      </div>
      <div className="absolute left-[67%] bottom-[11%] w-[6%]">
        <div className="aspect-[2/3] rounded-[40%] bg-[#201e19] shadow-md" />
      </div>

      {/* coffee mug */}
      <div className="absolute left-[16%] bottom-[11%] w-[7%]">
        <div className="relative aspect-square rounded-b-lg rounded-t-sm bg-[#e0623a]">
          <div className="absolute -right-[35%] top-[20%] h-[45%] w-[45%] rounded-full border-[3px] border-[#e0623a]" />
          <div className="absolute inset-x-[10%] top-0 h-[3px] rounded-full bg-black/20" />
        </div>
        <div className="absolute -top-2 left-1/2 h-3 w-2 -translate-x-1/2 rounded-full bg-white/30 blur-[2px]" />
      </div>

      {/* headphones on stand */}
      <div className="absolute right-[20%] bottom-[10%] w-[9%]">
        <div className="relative aspect-square">
          <div className="absolute inset-x-[15%] top-0 h-[55%] rounded-t-full border-[4px] border-b-0 border-[#2b2924]" />
          <div className="absolute left-[10%] top-[42%] h-[30%] w-[16%] rounded-full bg-[#2b2924]" />
          <div className="absolute right-[10%] top-[42%] h-[30%] w-[16%] rounded-full bg-[#2b2924]" />
          <div className="absolute inset-x-[46%] top-[70%] h-[30%] w-[8%] bg-[#3a3733]" />
        </div>
      </div>

      {/* floating dust particles */}
      <FloatingParticles count={10} />
    </div>
  );
}

function MonitorContent({
  stage,
  videoRef,
}: {
  stage: "off" | "boot" | "app" | "reel";
  videoRef: React.RefObject<HTMLVideoElement | null>;
}) {
  return (
    <>
      {stage === "boot" && (
        <div className="absolute inset-0 flex items-center justify-center bg-black">
          <span className="font-display text-[9px] sm:text-xs font-semibold tracking-[0.35em] text-white/90 animate-pulse">
            SK
          </span>
        </div>
      )}

      {stage === "app" && (
        <div className="absolute inset-0 flex flex-col bg-[#0c0c0e]">
          <div className="flex h-[16%] items-center gap-1 border-b border-white/10 px-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff8c42]" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
          </div>
          <div className="flex flex-1 gap-[2px] p-[3px]">
            <div className="w-[18%] rounded-sm bg-white/5" />
            <div className="flex-1 rounded-sm bg-[radial-gradient(circle_at_50%_40%,#26221c,#0c0c0e_75%)]" />
          </div>
          <div className="h-[26%] gap-[2px] p-[3px] flex flex-col">
            <div className="flex h-full gap-[2px]">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="flex-1 rounded-[2px]"
                  style={{
                    background: i % 2 === 0 ? "#ff8c42" : "#3f4a5c",
                    opacity: 0.85,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {stage === "reel" && (
        <>
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            muted
            loop
            playsInline
            preload="none"
            poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='10'%3E%3Crect width='16' height='10' fill='%230c0c0e'/%3E%3C/svg%3E"
          >
            <source src="/videos/showreel.mp4" type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.15),transparent_20%,transparent_80%,rgba(0,0,0,0.25))]" />
        </>
      )}

      {stage !== "off" && (
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay [background:repeating-linear-gradient(180deg,#fff_0px,#fff_1px,transparent_1px,transparent_3px)]" />
      )}
    </>
  );
}

function Plant({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <div className={className} style={{ transform: flip ? "scaleX(-1)" : undefined }}>
      <svg viewBox="0 0 60 90" fill="none" className="w-full h-auto">
        <path d="M30 90V45" stroke="#4a3626" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M30 50C18 40 8 40 4 22C18 24 26 34 30 46"
          fill="#5f7a52"
          opacity="0.9"
        />
        <path
          d="M30 46C34 30 44 24 56 20C54 38 44 42 30 50"
          fill="#7a9468"
          opacity="0.9"
        />
        <path
          d="M30 40C26 24 30 12 24 0C36 6 38 22 32 40"
          fill="#6b8a5a"
          opacity="0.9"
        />
        <path
          d="M14 88h32l-3-24H17z"
          fill="#c96a3d"
        />
      </svg>
    </div>
  );
}

function FloatingParticles({ count = 8 }: { count?: number }) {
  const items = Array.from({ length: count });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((_, i) => {
        const left = (i * 97) % 100;
        const delay = (i * 1.3) % 6;
        const duration = 6 + (i % 5);
        const size = 2 + (i % 3);
        const dx = (i % 2 === 0 ? 1 : -1) * (20 + (i % 4) * 10);
        return (
          <span
            key={i}
            className="absolute rounded-full bg-[var(--color-orange)]"
            style={{
              left: `${left}%`,
              bottom: "20%",
              width: size,
              height: size,
              opacity: 0,
              // @ts-expect-error custom property for keyframe
              "--dx": `${dx}px`,
              animation: `drift ${duration}s ease-in ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}
