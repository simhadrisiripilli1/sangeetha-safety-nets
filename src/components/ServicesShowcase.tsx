"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { safetyServices, type SafetyService } from "@/data/services";
import { scrollToSection } from "./SmoothScroll";
import { cn } from "@/lib/utils";

interface ServicesShowcaseProps {
  onSelectEnquiry: (serviceTitle: string) => void;
}

const CATEGORIES = ["All", "Residential", "Architectural", "Institutional", "Commercial"] as const;

export function ServicesShowcase({ onSelectEnquiry }: ServicesShowcaseProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [activeId, setActiveId] = useState<string>(safetyServices[0].id);

  const visibleServices =
    filter === "All"
      ? safetyServices
      : safetyServices.filter((s) => s.category === filter);

  const activeService: SafetyService =
    visibleServices.find((s) => s.id === activeId) ?? visibleServices[0];

  const handleEnquire = (serviceTitle: string) => {
    onSelectEnquiry(serviceTitle);
    scrollToSection("#contact");
  };

  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative border-t border-[#C6C9CC]/12 bg-[#101820] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-8 border-b border-[#C6C9CC]/14 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-[#00A878]">
              Solutions Directory — 11 Disciplines
            </p>
            <h2
              id="solutions-heading"
              className="mt-4 max-w-2xl font-serif text-[clamp(2.4rem,4.8vw,4.3rem)] font-light leading-[1.03] text-[#F7F7F3]"
            >
              Engineered for Every Space.
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter solutions">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => {
                  setFilter(cat);
                  const nextFirst =
                    cat === "All"
                      ? safetyServices[0]
                      : safetyServices.find((s) => s.category === cat);
                  if (nextFirst) setActiveId(nextFirst.id);
                }}
                className={cn(
                  "rounded-full px-4 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.22em] transition-all duration-300",
                  filter === cat
                    ? "bg-[#00A878] text-[#07111F]"
                    : "border border-[#C6C9CC]/22 text-[#C6C9CC]/80 hover:border-[#00A878]/60 hover:text-[#F7F7F3]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Architectural split view: indexed list left, sticky showcase right */}
        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="divide-y divide-[#C6C9CC]/14 lg:col-span-6">
            {visibleServices.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <div
                  key={service.id}
                  className={cn(
                    "group py-5 transition-colors duration-300",
                    isActive ? "opacity-100" : "opacity-75 hover:opacity-100"
                  )}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(service.id)}
                    onFocus={() => setActiveId(service.id)}
                    onClick={() => setActiveId(service.id)}
                    className="flex w-full items-baseline justify-between gap-4 text-left"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={cn(
                          "font-sans text-[11px] tabular-nums tracking-[0.2em] transition-colors",
                          isActive ? "text-[#00A878]" : "text-[#C6C9CC]/45"
                        )}
                      >
                        {service.number}
                      </span>
                      <span
                        className={cn(
                          "font-serif text-2xl font-light tracking-[0.01em] transition-all duration-300 sm:text-3xl",
                          isActive
                            ? "translate-x-1 text-[#F7F7F3]"
                            : "text-[#C6C9CC] group-hover:translate-x-1 group-hover:text-[#F7F7F3]"
                        )}
                      >
                        {service.title}
                      </span>
                    </div>
                    <span className="hidden shrink-0 font-sans text-[9px] uppercase tracking-[0.22em] text-[#C6C9CC]/45 sm:inline">
                      {service.category}
                    </span>
                  </button>

                  {/* Mobile inline expanded details */}
                  {isActive && (
                    <div className="mt-4 space-y-4 pl-8 sm:pl-11 lg:hidden">
                      <div className="group/img relative aspect-[16/10] w-full overflow-hidden border border-[#C6C9CC]/18 bg-[#07111F]">
                        <Image
                          src={service.imageSrc}
                          alt={service.imageAlt}
                          fill
                          sizes="(max-width: 1023px) 90vw, 50vw"
                          loading="lazy"
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover/img:scale-[1.045]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07111F]/55 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 rounded-full border border-[#C6C9CC]/24 bg-[#07111F]/78 px-3 py-1 font-sans text-[9px] uppercase tracking-[0.2em] text-[#F7F7F3]/90 backdrop-blur-md">
                          {service.imageLabel}
                        </span>
                      </div>
                      <p className="font-sans text-sm leading-relaxed text-[#C6C9CC]/85">
                        {service.shortDescription}
                      </p>
                      <p className="font-sans text-[10px] tracking-[0.1em] text-[#C6C9CC]/52">
                        Illustrative architectural visual — not a completed customer project photograph.
                      </p>
                      <button
                        type="button"
                        onClick={() => handleEnquire(service.title)}
                        className="btn-emerald inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.22em]"
                      >
                        Enquire About {service.title}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop sticky visual preview panel */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-28 space-y-6 border border-[#C6C9CC]/16 bg-[#07111F]/65 p-7 backdrop-blur-md">
              <div className="group/preview relative aspect-[16/10] w-full overflow-hidden border border-[#C6C9CC]/18 bg-[#07111F]">
                <Image
                  key={activeService.id}
                  src={activeService.imageSrc}
                  alt={activeService.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  loading="lazy"
                  className="animate-service-reveal object-cover object-center transition-transform duration-700 ease-out group-hover/preview:scale-[1.05]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07111F]/58 via-transparent to-[#07111F]/16" />
                <span className="absolute top-3.5 left-3.5 rounded-full border border-[#C6C9CC]/24 bg-[#07111F]/78 px-3 py-1 font-sans text-[9px] uppercase tracking-[0.22em] text-[#F7F7F3]/92 backdrop-blur-md">
                  {activeService.imageLabel}
                </span>
                <span className="absolute right-3.5 bottom-3.5 font-sans text-[9px] tabular-nums tracking-[0.24em] text-[#F7F7F3]/75">
                  {activeService.number} / {String(safetyServices.length).padStart(2, "0")}
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#00A878]">
                    Service {activeService.number} · {activeService.category}
                  </span>
                </div>

                <h3 className="mt-2 font-serif text-4xl font-light text-[#F7F7F3]">
                  {activeService.title}
                </h3>

                <p className="mt-3 font-sans text-sm leading-relaxed text-[#C6C9CC]/85">
                  {activeService.shortDescription}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {activeService.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-full border border-[#C6C9CC]/20 px-3.5 py-1.5 font-sans text-[10px] tracking-[0.12em] text-[#C6C9CC]/85"
                    >
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#C6C9CC]/14 pt-6">
                  <button
                    type="button"
                    onClick={() => handleEnquire(activeService.title)}
                    className="btn-emerald inline-flex items-center gap-2.5 rounded-full px-6 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.22em]"
                  >
                    Enquire Now
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-right font-sans text-[10px] tracking-[0.14em] text-[#C6C9CC]/50">
                    Illustrative visual · not a completed client project
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
