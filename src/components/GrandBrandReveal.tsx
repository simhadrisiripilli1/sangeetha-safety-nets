"use client";

import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandWordmark } from "./BrandWordmark";
import { scrollToSection } from "./SmoothScroll";

export function GrandBrandReveal() {
  return (
    <section
      aria-labelledby="grand-reveal-heading"
      className="relative flex min-h-[82svh] items-center justify-center overflow-hidden border-t border-[#C6C9CC]/14 bg-[#07111F] py-28 sm:py-36"
    >
      {/* Atmospheric architectural bookend using verified opening frame */}
      <img
        src="/frames/main-sequence/frame-001.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-105 object-cover opacity-35"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#07111F] via-[#07111F]/72 to-[#07111F]"
        aria-hidden="true"
      />
      <div
        className="emerald-ambient pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center sm:px-10">
        <p className="font-sans text-[10px] font-medium uppercase tracking-[0.38em] text-[#00A878]">
          06 — The Grand Brand Reveal
        </p>

        <h2
          id="grand-reveal-heading"
          className="mt-6 font-serif text-[clamp(2.5rem,5.4vw,4.8rem)] font-light leading-[1.03] text-[#F7F7F3]"
        >
          Your Space. Your Family.
          <br />
          <span className="italic text-[#C6C9CC]">Our Protection.</span>
        </h2>

        <div className="mx-auto my-10 h-px w-20 bg-[#00A878]/70" />

        <BrandWordmark variant="footer" className="mx-auto" />

        <p className="mt-5 font-serif text-xl font-light italic tracking-[0.04em] text-[#F7F7F3]/90 sm:text-2xl">
          {siteConfig.brand.tagline}
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#contact");
            }}
            className="btn-emerald inline-flex items-center gap-3 rounded-full px-9 py-4 font-sans text-[11px] font-semibold uppercase tracking-[0.26em]"
          >
            Get Your Free Quote
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
