"use client";

import { useState } from "react";
import { ArrowLeftRight, Expand, X } from "lucide-react";
import { galleryItems, type GalleryItem } from "@/data/gallery";
import { ReplaceableImageSlot } from "./ReplaceableImageSlot";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Scene Stills", "Replaceable Slots"] as const;

export function ProjectGallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const items =
    filter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.group === filter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-[#C6C9CC]/12 bg-[#101820] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-8 border-b border-[#C6C9CC]/14 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-[#00A878]">
              Visual Archive &amp; Gallery
            </p>
            <h2
              id="projects-heading"
              className="mt-4 max-w-2xl font-serif text-[clamp(2.4rem,4.8vw,4.2rem)] font-light leading-[1.03] text-[#F7F7F3]"
            >
              Frames &amp; Future Projects.
            </h2>
            <p className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-[#C6C9CC]/78">
              Scene stills below are extracted directly from your uploaded sequence.
              Empty slots are clearly marked for completed project photography and are
              never represented as finished client installations.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full px-4 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.22em] transition-all",
                  filter === f
                    ? "bg-[#00A878] text-[#07111F]"
                    : "border border-[#C6C9CC]/22 text-[#C6C9CC]/80 hover:border-[#00A878]/60 hover:text-[#F7F7F3]"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Curated Gallery Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {items.map((item) => (
            <article key={item.id} className="group flex flex-col">
              {item.imageSrc ? (
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="relative block overflow-hidden border border-[#C6C9CC]/18 text-left focus-visible:outline-[#00A878]"
                  aria-label={`Open full preview of ${item.title}`}
                >
                  <img
                    src={item.imageSrc}
                    alt={item.title}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-[#07111F]/0 transition-colors duration-300 group-hover:bg-[#07111F]/28" />
                  <span className="absolute top-4 left-4 rounded-full border border-[#C6C9CC]/26 bg-[#07111F]/72 px-3 py-1 font-sans text-[9px] uppercase tracking-[0.22em] text-[#F7F7F3] backdrop-blur-md">
                    {item.tag}
                  </span>
                  <span className="absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F7F3]/35 bg-[#07111F]/72 text-[#F7F7F3] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
              ) : (
                <ReplaceableImageSlot
                  title={item.title}
                  hint={item.caption}
                  badge={item.tag}
                  aspectClass="aspect-[16/10]"
                />
              )}

              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-2xl font-light text-[#F7F7F3]">
                  {item.title}
                </h3>
                <span className="shrink-0 font-sans text-[9px] uppercase tracking-[0.2em] text-[#C6C9CC]/50">
                  {item.group}
                </span>
              </div>
              <p className="mt-1 font-sans text-xs text-[#C6C9CC]/70">{item.subtitle}</p>
            </article>
          ))}
        </div>

        {/* Before / After Module — Honest Readiness Card */}
        <div className="mt-16 border border-[#C6C9CC]/16 bg-[#07111F]/60 p-7 sm:p-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#00A878]/40 bg-[#00A878]/10 text-[#00A878]">
                <ArrowLeftRight className="h-4 w-4" />
              </div>
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#00A878]">
                  Before &amp; After Comparison
                </p>
                <h3 className="mt-1 font-serif text-2xl font-light text-[#F7F7F3]">
                  Ready for a Genuine Matched Photo Pair
                </h3>
                <p className="mt-2 max-w-2xl font-sans text-xs leading-relaxed text-[#C6C9CC]/76 sm:text-[13px]">
                  No matched same-angle before/after photographs were included in the
                  uploaded archive. Once you provide a real before-and-after balcony pair,
                  this slot activates an interactive draggable comparison slider without
                  altering or fabricating any imagery.
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-[#C6C9CC]/24 px-4 py-1.5 font-sans text-[9px] uppercase tracking-[0.24em] text-[#C6C9CC]/72">
              Awaiting Photo Pair
            </span>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Verified Scene Stills */}
      {lightboxItem && lightboxItem.imageSrc && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#07111F]/94 p-4 backdrop-blur-xl sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-5xl border border-[#C6C9CC]/20 bg-[#0B1726]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F7F3]/25 bg-[#07111F]/80 text-[#F7F7F3] transition hover:border-[#00A878]"
              aria-label="Close image preview"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxItem.imageSrc}
              alt={lightboxItem.title}
              className="max-h-[72vh] w-full object-contain bg-[#07111F]"
            />
            <div className="flex flex-col justify-between gap-3 border-t border-[#C6C9CC]/14 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#00A878]">
                  {lightboxItem.tag}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-light text-[#F7F7F3]">
                  {lightboxItem.title}
                </h3>
                <p className="mt-1 max-w-2xl font-sans text-xs text-[#C6C9CC]/78">
                  {lightboxItem.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
