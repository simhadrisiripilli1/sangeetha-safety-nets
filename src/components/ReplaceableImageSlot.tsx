import { ImagePlus } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReplaceableImageSlotProps {
  title: string;
  hint: string;
  badge?: string;
  aspectClass?: string;
  className?: string;
}

/**
 * Tasteful architectural placeholder clearly labeled as awaiting an actual photo.
 * Prevents ever misrepresenting mock imagery or stock photos as completed projects.
 */
export function ReplaceableImageSlot({
  title,
  hint,
  badge = "Replaceable Image Slot",
  aspectClass = "aspect-[16/10]",
  className,
}: ReplaceableImageSlotProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col justify-between overflow-hidden border border-[#C6C9CC]/18 bg-gradient-to-br from-[#101820] via-[#0B1726] to-[#07111F] p-6 sm:p-8",
        aspectClass,
        className
      )}
    >
      {/* Subtle architectural mesh grid motif */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(198,201,204,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(198,201,204,0.35) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#00A878]/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Corner registration marks */}
      <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-[#00A878]/60" aria-hidden="true" />
      <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-[#00A878]/60" aria-hidden="true" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#00A878]/60" aria-hidden="true" />
      <span className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-r border-b border-[#00A878]/60" aria-hidden="true" />

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#00A878]/35 bg-[#07111F]/70 px-3 py-1 font-sans text-[9px] font-medium uppercase tracking-[0.24em] text-[#00A878]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00A878]" />
          {badge}
        </span>
        <ImagePlus className="h-4 w-4 text-[#C6C9CC]/50" strokeWidth={1.5} />
      </div>

      <div className="relative z-10 mt-auto max-w-md pt-6">
        <p className="font-serif text-xl font-light tracking-[0.02em] text-[#F7F7F3] sm:text-2xl">
          {title}
        </p>
        <p className="mt-2 font-sans text-xs leading-relaxed text-[#C6C9CC]/72">
          {hint}
        </p>
        <p className="mt-3 font-sans text-[9px] uppercase tracking-[0.22em] text-[#C6C9CC]/48">
          Placeholder — not a completed project photograph
        </p>
      </div>
    </div>
  );
}
