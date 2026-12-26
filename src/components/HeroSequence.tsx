"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { storyBeats } from "@/data/story";
import { getNearestLoadedFrame, preloadFrameSequence } from "@/lib/preload";
import { BrandWordmark } from "./BrandWordmark";
import { CinematicPreloader } from "./CinematicPreloader";
import { scrollToSection } from "./SmoothScroll";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const PARTICLES = [
  { left: "12%", top: "24%", size: 2, delay: "0s", dur: "11s" },
  { left: "26%", top: "68%", size: 3, delay: "1.4s", dur: "13s" },
  { left: "38%", top: "18%", size: 2, delay: "2.2s", dur: "10s" },
  { left: "58%", top: "74%", size: 2.5, delay: "0.7s", dur: "12s" },
  { left: "72%", top: "28%", size: 2, delay: "3.1s", dur: "9.5s" },
  { left: "86%", top: "60%", size: 3, delay: "1.9s", dur: "14s" },
  { left: "92%", top: "22%", size: 2, delay: "0.4s", dur: "11.5s" },
];

export function HeroSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroOverlayRef = useRef<HTMLDivElement>(null);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const frameReadoutRef = useRef<HTMLSpanElement>(null);
  const chapterLabelRef = useRef<HTMLSpanElement>(null);

  const framesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(siteConfig.sequence.frameCount).fill(null)
  );
  const currentFrameRef = useRef(0);
  const rafDrawRef = useRef<number | null>(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [criticalReady, setCriticalReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const img = getNearestLoadedFrame(framesRef.current, frameIndex);
    if (!img) return;

    const vw = canvas.clientWidth;
    const vh = canvas.clientHeight;
    if (vw === 0 || vh === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(vw * dpr);
    const targetH = Math.round(vh * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Aspect-ratio-preserving cover calculation (zero stretching)
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const viewRatio = vw / vh;
    let drawW: number;
    let drawH: number;
    let offsetX: number;
    let offsetY: number;

    if (viewRatio > imgRatio) {
      drawW = vw;
      drawH = vw / imgRatio;
      offsetX = 0;
      offsetY = (vh - drawH) * 0.46;
    } else {
      drawH = vh;
      drawW = vh * imgRatio;
      offsetX = (vw - drawW) * 0.5;
      offsetY = 0;
    }

    ctx.fillStyle = "#07111F";
    ctx.fillRect(0, 0, vw, vh);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  const scheduleDraw = (frameIndex: number) => {
    currentFrameRef.current = frameIndex;
    if (rafDrawRef.current !== null) return;
    rafDrawRef.current = window.requestAnimationFrame(() => {
      rafDrawRef.current = null;
      drawFrame(currentFrameRef.current);
    });
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    if (mq.matches) {
      setLoadProgress(100);
      setCriticalReady(true);
      return;
    }

    let aborted = false;

    // Safety fallback so a slow network never traps visitors on the loader
    const safetyTimer = window.setTimeout(() => {
      if (!aborted) setCriticalReady(true);
    }, 6500);

    preloadFrameSequence(
      framesRef.current,
      {
        onProgress: (loaded, total) => {
          if (aborted) return;
          setLoadProgress((loaded / total) * 100);
        },
        onFrameLoaded: (idx) => {
          if (aborted) return;
          if (idx === 0 || Math.abs(idx - currentFrameRef.current) <= 1) {
            scheduleDraw(currentFrameRef.current);
          }
        },
        onCriticalReady: () => {
          if (aborted) return;
          window.clearTimeout(safetyTimer);
          setCriticalReady(true);
          scheduleDraw(currentFrameRef.current);
        },
      },
      {
        isAborted: () => aborted,
        concurrency: 6,
        criticalCount: 16,
      }
    );

    const onResize = () => scheduleDraw(currentFrameRef.current);
    window.addEventListener("resize", onResize);

    return () => {
      aborted = true;
      window.clearTimeout(safetyTimer);
      window.removeEventListener("resize", onResize);
      if (rafDrawRef.current !== null) {
        window.cancelAnimationFrame(rafDrawRef.current);
        rafDrawRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !pinRef.current) return;

    const totalFrames = siteConfig.sequence.frameCount;

    const updateOverlays = (progress: number) => {
      // Hero title block fades away smoothly between 0.00 and 0.115
      if (heroOverlayRef.current) {
        const heroAlpha = Math.max(0, 1 - progress / 0.11);
        const heroShift = progress * -220;
        heroOverlayRef.current.style.opacity = heroAlpha.toFixed(3);
        heroOverlayRef.current.style.transform = `translate3d(0, ${heroShift.toFixed(1)}px, 0)`;
        heroOverlayRef.current.style.pointerEvents = heroAlpha > 0.15 ? "auto" : "none";
      }

      // Story beats fade in/hold/fade out cleanly across progress ranges
      storyBeats.forEach((beat, idx) => {
        const el = beatRefs.current[idx];
        if (!el) return;
        const fadeInSpan = 0.05;
        const fadeOutSpan = 0.05;
        let alpha = 0;

        if (progress >= beat.start && progress <= beat.end) {
          if (progress < beat.start + fadeInSpan) {
            alpha = (progress - beat.start) / fadeInSpan;
          } else if (beat.end < 0.98 && progress > beat.end - fadeOutSpan) {
            alpha = (beat.end - progress) / fadeOutSpan;
          } else {
            alpha = 1;
          }
        }

        const clamped = Math.max(0, Math.min(1, alpha));
        const yOffset = (1 - clamped) * 24;
        el.style.opacity = clamped.toFixed(3);
        el.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0)`;
        el.style.pointerEvents = clamped > 0.25 ? "auto" : "none";
      });

      // Right-hand progress bar & chapter label
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleY(${Math.max(0.02, progress).toFixed(3)})`;
      }
      if (chapterLabelRef.current) {
        if (progress < 0.36) chapterLabelRef.current.textContent = "01 / Reveal";
        else if (progress < 0.74) chapterLabelRef.current.textContent = "02 / Detail";
        else chapterLabelRef.current.textContent = "03 / Family";
      }
    };

    const ctx = gsap.context(() => {
      const state = { frame: 0 };

      updateOverlays(0);

      gsap.to(state, {
        frame: totalFrames - 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.round(state.frame);
            scheduleDraw(idx);
            if (frameReadoutRef.current) {
              frameReadoutRef.current.textContent = `${String(idx + 1).padStart(3, "0")} / ${totalFrames}`;
            }
            updateOverlays(self.progress);
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section id="home" className="relative bg-[#07111F] pt-28 pb-20">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="relative overflow-hidden border border-[#C6C9CC]/15">
            <img
              src="/frames/main-sequence/frame-001.webp"
              alt="Modern residential apartment tower at golden hour"
              className="h-[72vh] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07111F] via-[#07111F]/45 to-[#07111F]/35" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <BrandWordmark variant="hero" />
              <p className="mt-6 font-sans text-xs uppercase tracking-[0.34em] text-[#00A878]">
                {siteConfig.brand.tagline}
              </p>
              <a
                href="#solutions"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#solutions");
                }}
                className="btn-emerald mt-10 rounded-full px-8 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.24em]"
              >
                Explore Our Protection
              </a>
            </div>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {storyBeats.map((beat, i) => {
              const fallbackSrc =
                i === 0
                  ? "/frames/main-sequence/frame-001.webp"
                  : i === 1
                    ? "/frames/main-sequence/frame-075.webp"
                    : "/frames/main-sequence/frame-120.webp";
              return (
                <article key={beat.id} className="space-y-4">
                  <div className="overflow-hidden border border-[#C6C9CC]/15">
                    <img src={fallbackSrc} alt={beat.headline} className="aspect-video w-full object-cover" />
                  </div>
                  <p className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#00A878]">
                    {beat.eyebrow}
                  </p>
                  <h2 className="font-serif text-3xl font-light text-[#F7F7F3]">{beat.headline}</h2>
                  <p className="font-sans text-sm leading-relaxed text-[#C6C9CC]/85">{beat.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <CinematicPreloader progress={loadProgress} ready={criticalReady} />

      <section
        ref={sectionRef}
        id="home"
        aria-label="Sangeetha Safety Nets cinematic showcase"
        className="relative h-[560vh] bg-[#07111F]"
      >
        <div
          ref={pinRef}
          className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#07111F]"
        >
          {/* Fallback initial poster behind canvas until frame 001 paints */}
          <img
            src="/frames/main-sequence/frame-001.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Flagship DPR-aware HTML5 Canvas */}
          <canvas
            ref={canvasRef}
            className="relative z-10 block h-full w-full"
            aria-label="Scroll-controlled architectural safety net story sequence"
          />

          {/* Atmospheric Vignette & Readability Scrims */}
          <div
            className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(7,17,31,0.58)_100%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[44vh] bg-gradient-to-t from-[#07111F]/90 via-[#07111F]/35 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[28vh] bg-gradient-to-b from-[#07111F]/70 via-[#07111F]/22 to-transparent"
            aria-hidden="true"
          />

          {/* Subtle emerald atmospheric dust particles */}
          <div className="particle-layer pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
            {PARTICLES.map((p, idx) => (
              <span
                key={idx}
                className="animate-float-slow absolute rounded-full bg-[#00A878]/55 blur-[1px]"
                style={{
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDelay: p.delay,
                  animationDuration: p.dur,
                }}
              />
            ))}
          </div>

          {/* Opening Hero Typography Overlay (Frame 001) */}
          <div
            ref={heroOverlayRef}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center will-change-transform"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#00A878]" />
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.38em] text-[#F7F7F3]/85">
                Architectural Protection
              </span>
              <span className="h-px w-8 bg-[#00A878]" />
            </div>

            <h1 className="sr-only">
              Sangeetha Safety Nets — Protection Without Compromise.
            </h1>
            <BrandWordmark variant="hero" />

            <p className="mt-6 font-serif text-[clamp(1.25rem,2.4vw,1.85rem)] font-light italic tracking-[0.04em] text-[#F7F7F3]/95 drop-shadow-[0_6px_24px_rgba(7,17,31,0.85)]">
              {siteConfig.brand.tagline}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#solutions"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#solutions");
                }}
                className="btn-emerald inline-flex items-center gap-3 rounded-full px-8 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.24em]"
              >
                Explore Our Protection
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#contact");
                }}
                className="btn-outline-lux inline-flex items-center rounded-full bg-[#07111F]/35 px-7 py-3.5 font-sans text-[11px] font-medium uppercase tracking-[0.24em] backdrop-blur-md"
              >
                Get Your Free Quote
              </a>
            </div>

            {/* Minimal vertical scroll cue */}
            <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2.5 sm:bottom-10">
              <span className="font-sans text-[9px] uppercase tracking-[0.36em] text-[#C6C9CC]/75">
                Scroll to enter
              </span>
              <span className="relative h-12 w-px overflow-hidden bg-[#C6C9CC]/25">
                <span className="animate-scroll-line absolute inset-0 bg-[#00A878]" />
              </span>
            </div>
          </div>

          {/* Synchronized Editorial Story Beat Overlays */}
          {storyBeats.map((beat, idx) => (
            <div
              key={beat.id}
              ref={(el) => {
                beatRefs.current[idx] = el;
              }}
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 z-30 flex items-end px-6 pb-16 will-change-transform sm:px-10 sm:pb-20 lg:items-center lg:px-16 lg:pb-0"
            >
              {/* Subtle detail callouts during close-up hold */}
              {beat.callouts?.map((c) => (
                <div
                  key={c.label}
                  className="pointer-events-none absolute hidden max-w-[210px] items-start gap-2.5 xl:flex"
                  style={{ top: c.top, left: c.left }}
                >
                  <span className="mt-1.5 flex h-3 w-3 shrink-0 items-center justify-center rounded-full border border-[#00A878] bg-[#07111F]/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00A878]" />
                  </span>
                  <div className="border-l border-[#00A878]/50 bg-[#07111F]/72 px-3 py-2 backdrop-blur-md">
                    <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#F7F7F3]">
                      {c.label}
                    </p>
                    <p className="mt-1 font-sans text-[11px] leading-snug text-[#C6C9CC]/85">
                      {c.detail}
                    </p>
                  </div>
                </div>
              ))}

              <div
                className={cn(
                  "glass-panel w-full max-w-lg rounded-sm p-6 sm:p-9 lg:max-w-[520px]",
                  beat.align === "right" && "lg:ml-auto"
                )}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-[#00A878]">
                    {beat.eyebrow}
                  </span>
                  <span className="font-sans text-[9px] uppercase tracking-[0.22em] text-[#C6C9CC]/50">
                    {beat.frameRange}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.06] tracking-[0.01em] text-[#F7F7F3]">
                  {beat.headline}
                </h2>

                <p className="mt-4 font-sans text-sm leading-relaxed text-[#C6C9CC]/90 sm:text-[15px]">
                  {beat.body}
                </p>

                {beat.secondaryNote && (
                  <p className="mt-4 border-t border-[#C6C9CC]/15 pt-3.5 font-sans text-[11px] leading-relaxed text-[#C6C9CC]/68">
                    {beat.secondaryNote}
                  </p>
                )}
              </div>
            </div>
          ))}

          {/* Right-Edge Minimal Telemetry / Progress Rail */}
          <div className="pointer-events-none absolute top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex lg:right-9">
            <span
              ref={chapterLabelRef}
              className="font-sans text-[9px] uppercase tracking-[0.28em] text-[#F7F7F3]/75"
            >
              01 / Reveal
            </span>
            <div className="relative h-28 w-px overflow-hidden bg-[#C6C9CC]/24">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-top bg-[#00A878] will-change-transform"
                style={{ transform: "scaleY(0.02)" }}
              />
            </div>
            <span
              ref={frameReadoutRef}
              className="font-sans text-[9px] tabular-nums tracking-[0.2em] text-[#C6C9CC]/60"
            >
              001 / {siteConfig.sequence.frameCount}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
