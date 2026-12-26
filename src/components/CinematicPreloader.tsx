"use client";

import { useEffect, useState } from "react";
import { BrandWordmark } from "./BrandWordmark";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface CinematicPreloaderProps {
  progress: number; // 0..100
  ready: boolean;
}

export function CinematicPreloader({ progress, ready }: CinematicPreloaderProps) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => setHidden(true), 780);
    return () => window.clearTimeout(t);
  }, [ready]);

  if (hidden) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07111F] px-6 transition-all duration-700 ease-out",
        ready ? "pointer-events-none opacity-0" : "opacity-100"
      )}
      aria-live="polite"
      aria-label="Loading Sangeetha Safety Nets cinematic experience"
    >
      <div className="emerald-ambient pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        <BrandWordmark variant="preloader" />
        <p className="mt-5 font-sans text-[10px] uppercase tracking-[0.34em] text-[#00A878]">
          {siteConfig.brand.tagline}
        </p>

        <div className="mt-12 w-full">
          <div className="mb-3 flex items-center justify-between font-sans text-[10px] uppercase tracking-[0.26em] text-[#C6C9CC]/70">
            <span>Preparing Cinema</span>
            <span className="tabular-nums text-[#F7F7F3]">{Math.round(progress)}%</span>
          </div>
          <div className="h-px w-full overflow-hidden bg-[#C6C9CC]/18">
            <div
              className="h-full bg-[#00A878] transition-all duration-200 ease-out"
              style={{ width: `${Math.min(100, Math.max(4, progress))}%` }}
            />
          </div>
        </div>

        <p className="mt-5 font-sans text-[10px] tracking-[0.18em] text-[#C6C9CC]/45">
          Scroll-controlled architectural showcase
        </p>
      </div>
    </div>
  );
}
