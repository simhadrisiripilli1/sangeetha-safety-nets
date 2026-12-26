"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Feather, ShieldCheck, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function PigeonProtection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".pp-reveal", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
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
      aria-labelledby="pigeon-protection-heading"
      className="relative overflow-hidden border-t border-[#C6C9CC]/12 bg-[#07111F] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="pp-reveal lg:col-span-6">
            <div className="group relative aspect-[16/10] w-full overflow-hidden border border-[#C6C9CC]/18 bg-[#101820]">
              <Image
                src="/images/services/pigeon-protection-nets.webp"
                alt="Spotless modern apartment balcony enclosed by a fine bird-exclusion safety net with two healthy pigeons remaining safely outside on the exterior stone ledge"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                loading="lazy"
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07111F]/52 via-transparent to-transparent" />
              <span className="absolute top-4 left-4 rounded-full border border-[#C6C9CC]/24 bg-[#07111F]/76 px-3 py-1 font-sans text-[9px] uppercase tracking-[0.22em] text-[#F7F7F3]/90 backdrop-blur-md">
                Illustrative visual — Bird safety
              </span>
            </div>
            <p className="mt-3 font-sans text-[10px] tracking-[0.12em] text-[#C6C9CC]/50">
              Illustrative visual — pigeons remain safely outside the enclosed balcony.
            </p>
          </div>

          <div className="pp-reveal lg:col-span-6">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-[#00A878]">
              05 — Pigeon Protection
            </p>
            <h2
              id="pigeon-protection-heading"
              className="mt-4 font-serif text-[clamp(2.35rem,4.6vw,4.1rem)] font-light leading-[1.04] text-[#F7F7F3]"
            >
              Keep Your Spaces Clean.
              <br />
              <span className="italic text-[#C6C9CC]">Keep Birds Safe.</span>
            </h2>

            <p className="mt-6 max-w-xl font-sans text-sm leading-relaxed text-[#C6C9CC]/82 sm:text-[15px]">
              Our pigeon protection approach focuses on clean, humane exclusion. Carefully
              fitted netting prevents birds from roosting or nesting on balconies, AC
              ledges, and open utility shafts — while ensuring they remain completely safe
              and unharmed outside your home.
            </p>

            <div className="mt-10 divide-y divide-[#C6C9CC]/14 border-y border-[#C6C9CC]/14">
              <div className="flex items-start gap-4 py-5">
                <Feather className="mt-0.5 h-4 w-4 shrink-0 text-[#00A878]" strokeWidth={1.6} />
                <div>
                  <h3 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#F7F7F3]">
                    Humane Exclusion
                  </h3>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-[#C6C9CC]/75">
                    Creates a gentle physical boundary without harming or trapping birds.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#00A878]" strokeWidth={1.6} />
                <div>
                  <h3 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#F7F7F3]">
                    Cleaner Everyday Living
                  </h3>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-[#C6C9CC]/75">
                    Helps keep balconies, seating areas, ledges, and ducts tidy and fresh.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#00A878]" strokeWidth={1.6} />
                <div>
                  <h3 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#F7F7F3]">
                    Unobstructed Light &amp; Air
                  </h3>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-[#C6C9CC]/75">
                    Neat tensioned lines sit cleanly along architectural recesses without
                    heavy visual clutter.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
