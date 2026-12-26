import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

interface BrandWordmarkProps {
  variant?: "nav" | "hero" | "footer" | "preloader";
  className?: string;
}

/**
 * Refined typographic wordmark for SANGEETHA SAFETY NETS.
 * Deliberately contains no invented logo symbol or icon mark.
 */
export function BrandWordmark({ variant = "nav", className }: BrandWordmarkProps) {
  if (variant === "hero") {
    return (
      <div className={cn("select-none", className)}>
        <span className="block font-serif text-[clamp(3.2rem,9.2vw,8.2rem)] font-light leading-[0.86] tracking-[0.14em] text-[#F7F7F3] drop-shadow-[0_12px_40px_rgba(7,17,31,0.72)]">
          {siteConfig.brand.line1}
        </span>
        <span className="mt-2 block font-sans text-[clamp(0.85rem,2vw,1.35rem)] font-normal tracking-[0.52em] text-[#C6C9CC] sm:mt-3">
          {siteConfig.brand.line2}
        </span>
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className={cn("select-none", className)}>
        <span className="block font-serif text-[clamp(2.2rem,5vw,4.2rem)] font-light leading-[0.9] tracking-[0.16em] text-[#F7F7F3]">
          {siteConfig.brand.line1}
        </span>
        <span className="mt-2 block font-sans text-xs font-medium tracking-[0.46em] text-[#00A878]">
          {siteConfig.brand.line2}
        </span>
      </div>
    );
  }

  if (variant === "preloader") {
    return (
      <div className={cn("select-none text-center", className)}>
        <span className="block font-serif text-[clamp(2rem,5vw,3.5rem)] font-light leading-[0.92] tracking-[0.2em] text-[#F7F7F3]">
          {siteConfig.brand.line1}
        </span>
        <span className="mt-2 block font-sans text-[11px] font-medium tracking-[0.52em] text-[#C6C9CC]">
          {siteConfig.brand.line2}
        </span>
      </div>
    );
  }

  return (
    <span className={cn("inline-flex flex-col leading-none select-none", className)}>
      <span className="font-serif text-lg font-medium tracking-[0.2em] text-[#F7F7F3] sm:text-xl">
        {siteConfig.brand.line1}
      </span>
      <span className="mt-1 font-sans text-[9px] font-medium tracking-[0.42em] text-[#00A878]">
        {siteConfig.brand.line2}
      </span>
    </span>
  );
}
