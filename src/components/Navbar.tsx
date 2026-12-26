"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandWordmark } from "./BrandWordmark";
import { scrollToSection } from "./SmoothScroll";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = siteConfig.nav
      .map((n) => document.querySelector(n.href))
      .filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveHref(href);
    scrollToSection(href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-[#07111F]/80 border-b border-[#C6C9CC]/14 py-3.5 backdrop-blur-xl"
            : "bg-gradient-to-b from-[#07111F]/72 via-[#07111F]/28 to-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="focus-visible:outline-none"
            aria-label="Sangeetha Safety Nets — Home"
          >
            <BrandWordmark variant="nav" />
          </a>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
            {siteConfig.nav.map((item) => {
              const active = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "group relative py-1 font-sans text-[11px] font-medium uppercase tracking-[0.26em] transition-colors duration-300",
                    active ? "text-[#F7F7F3]" : "text-[#C6C9CC]/80 hover:text-[#F7F7F3]"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute right-0 bottom-0 left-0 h-px bg-[#00A878] transition-transform duration-300 origin-left",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="btn-outline-lux rounded-full px-5 py-2 font-sans text-[10px] font-medium uppercase tracking-[0.24em]"
            >
              Free Quote
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6C9CC]/24 text-[#F7F7F3] transition hover:border-[#00A878] lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col justify-between bg-[#07111F]/97 px-8 pt-28 pb-12 backdrop-blur-2xl transition-all duration-500 lg:hidden",
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      >
        <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
          {siteConfig.nav.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="flex items-baseline justify-between border-b border-[#C6C9CC]/12 pb-4 font-serif text-3xl font-light tracking-[0.06em] text-[#F7F7F3] transition-colors hover:text-[#00A878]"
            >
              <span>{item.label}</span>
              <span className="font-sans text-[10px] tracking-[0.24em] text-[#C6C9CC]/50">
                0{idx + 1}
              </span>
            </a>
          ))}
        </nav>

        <div className="space-y-4">
          <p className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#00A878]">
            {siteConfig.brand.tagline}
          </p>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="btn-emerald inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.24em]"
          >
            Get Your Free Quote
          </a>
        </div>
      </div>
    </>
  );
}
