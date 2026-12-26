"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function HomeProtection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hp-reveal", {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="complete-protection-heading"
      className="relative bg-[#101820] py-24 sm:py-32 lg:py-40"
    >
      <div className="emerald-ambient pointer-events-none absolute top-0 left-1/2 h-[420px] w-[760px] -translate-x-1/2 opacity-50" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="hp-reveal flex flex-col gap-6 border-b border-[#C6C9CC]/15 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-[#00A878]">
              04 — Complete Home Protection
            </p>
            <h2
              id="complete-protection-heading"
              className="mt-4 max-w-2xl font-serif text-[clamp(2.4rem,5vw,4.4rem)] font-light leading-[1.02] text-[#F7F7F3]"
            >
              Protection for Every Corner.
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed text-[#C6C9CC]/82 sm:text-[15px]">
            From high-rise balconies to interior stairwells and sunlit windows, every
            enclosure is measured around your home&apos;s architecture so safety feels quiet,
            ordered, and effortless.
          </p>
        </div>

        {/* Architectural asymmetric 3-space spread */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Balcony — Verified Frame */}
          <article className="hp-reveal flex flex-col lg:col-span-7">
            <div className="group relative aspect-[16/10] w-full overflow-hidden border border-[#C6C9CC]/18 bg-[#07111F]">
              <Image
                src="/frames/main-sequence/frame-075.webp"
                alt="Close-up architectural view of an enclosed apartment balcony with tensioned safety netting"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                loading="lazy"
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
              />
              <span className="absolute top-4 left-4 rounded-full border border-[#C6C9CC]/25 bg-[#07111F]/72 px-3 py-1 font-sans text-[9px] uppercase tracking-[0.24em] text-[#F7F7F3] backdrop-blur-md">
                Captured Frame 075
              </span>
            </div>
            <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
              <h3 className="font-serif text-3xl font-light text-[#F7F7F3]">
                Balcony Protection
              </h3>
              <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#00A878]">
                High-Rise &amp; Corner Elevations
              </span>
            </div>
            <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-[#C6C9CC]/80">
              Full-height tensioned netting aligned cleanly along railings, soffits, and
              vertical edges — preserving views, breeze, and architectural balance.
            </p>
          </article>

          {/* Staircase & Window — Matching Illustrative Architectural Visuals */}
          <div className="flex flex-col gap-8 lg:col-span-5">
            <article className="hp-reveal">
              <div className="group relative aspect-[16/10] w-full overflow-hidden border border-[#C6C9CC]/18 bg-[#07111F]">
                <Image
                  src="/images/services/staircase-safety-nets.webp"
                  alt="Elegant modern duplex interior staircase with a finely tensioned protective safety net across the stairwell void"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  loading="lazy"
                  className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07111F]/48 via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 rounded-full border border-[#C6C9CC]/24 bg-[#07111F]/76 px-3 py-1 font-sans text-[9px] uppercase tracking-[0.22em] text-[#F7F7F3]/90 backdrop-blur-md">
                  Illustrative visual
                </span>
              </div>
              <div className="mt-4">
                <h3 className="font-serif text-2xl font-light text-[#F7F7F3]">
                  Staircase &amp; Void Coverage
                </h3>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#C6C9CC]/76">
                  Thoughtfully contoured barriers for open risers, landings, and multi-level
                  railings inside family residences.
                </p>
              </div>
            </article>

            <article className="hp-reveal">
              <div className="group relative aspect-[16/10] w-full overflow-hidden border border-[#C6C9CC]/18 bg-[#07111F]">
                <Image
                  src="/images/services/window-safety-nets.webp"
                  alt="Close-up of a modern residential window fitted with a discreet tensioned protective safety net in warm golden-hour sunlight"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  loading="lazy"
                  className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07111F]/48 via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 rounded-full border border-[#C6C9CC]/24 bg-[#07111F]/76 px-3 py-1 font-sans text-[9px] uppercase tracking-[0.22em] text-[#F7F7F3]/90 backdrop-blur-md">
                  Illustrative visual
                </span>
              </div>
              <div className="mt-4">
                <h3 className="font-serif text-2xl font-light text-[#F7F7F3]">
                  Window Openings
                </h3>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#C6C9CC]/76">
                  Measured to each recess so windows remain airy and bright with a calm layer
                  of everyday protection.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
