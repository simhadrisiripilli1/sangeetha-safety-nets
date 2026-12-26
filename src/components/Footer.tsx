"use client";

import { siteConfig } from "@/config/site";
import { BrandWordmark } from "./BrandWordmark";
import { scrollToSection } from "./SmoothScroll";

export function Footer() {
  return (
    <footer className="border-t border-[#C6C9CC]/14 bg-[#07111F] pt-20 pb-12">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-12 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandWordmark variant="footer" />
            <p className="mt-4 font-serif text-lg italic text-[#C6C9CC]/82">
              {siteConfig.brand.tagline}
            </p>
            <p className="mt-4 max-w-sm font-sans text-xs leading-relaxed text-[#C6C9CC]/62">
              {siteConfig.brand.description}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-[#00A878]">
              Navigate
            </p>
            <ul className="mt-5 space-y-3">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="font-sans text-xs uppercase tracking-[0.2em] text-[#C6C9CC]/75 transition hover:text-[#F7F7F3]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-[#00A878]">
              Business Details (Placeholder)
            </p>
            <ul className="mt-5 space-y-2.5 font-sans text-xs text-[#C6C9CC]/70">
              <li>{siteConfig.contact.phoneDisplay}</li>
              <li>{siteConfig.contact.emailDisplay}</li>
              <li>{siteConfig.contact.addressDisplay}</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              {siteConfig.social.map((s) => (
                <span
                  key={s.label}
                  className="rounded-full border border-[#C6C9CC]/18 px-3 py-1 font-sans text-[9px] uppercase tracking-[0.2em] text-[#C6C9CC]/52"
                  title={s.placeholder}
                >
                  {s.label} · Placeholder
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#C6C9CC]/12 pt-8 sm:flex-row sm:items-center">
          <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#C6C9CC]/50">
            © {new Date().getFullYear()} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p className="font-sans text-[10px] tracking-[0.14em] text-[#C6C9CC]/45">
            Replace placeholders in src/config/site.ts before production launch.
          </p>
        </div>
      </div>
    </footer>
  );
}
