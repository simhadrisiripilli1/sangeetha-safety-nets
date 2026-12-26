/**
 * SANGEETHA SAFETY NETS — Central Site Configuration
 * ------------------------------------------------------------------
 * Replace the [PLACEHOLDER] values below with verified business details
 * before launching to production. No phone numbers, emails, physical
 * addresses, or social profiles have been invented.
 */

export const siteConfig = {
  brand: {
    name: "Sangeetha Safety Nets",
    line1: "SANGEETHA",
    line2: "SAFETY NETS",
    tagline: "Protection Without Compromise.",
    description:
      "Architectural safety net solutions thoughtfully tailored for residences, balconies, windows, staircases, pigeon protection, and commercial spaces.",
  },

  nav: [
    { label: "Home", href: "#home" },
    { label: "Solutions", href: "#solutions" },
    { label: "Why Us", href: "#why-us" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],

  contact: {
    /** Replace with real international format digits only, e.g. "919876543210" */
    whatsappNumberPlaceholder: "",
    whatsappDisplay: "[WHATSAPP NUMBER — PLACEHOLDER]",
    phoneDisplay: "[PHONE NUMBER — PLACEHOLDER]",
    emailDisplay: "[EMAIL ADDRESS — PLACEHOLDER]",
    addressDisplay: "[OFFICE ADDRESS / CITY — PLACEHOLDER]",
    serviceHoursDisplay: "[BUSINESS HOURS — PLACEHOLDER]",
    serviceAreasDisplay: "[SERVICE AREAS — PLACEHOLDER]",
  },

  social: [
    { label: "Instagram", href: "", placeholder: "[INSTAGRAM URL — PLACEHOLDER]" },
    { label: "Facebook", href: "", placeholder: "[FACEBOOK URL — PLACEHOLDER]" },
    { label: "YouTube", href: "", placeholder: "[YOUTUBE URL — PLACEHOLDER]" },
  ],

  sequence: {
    frameCount: 120,
    width: 1280,
    height: 720,
    basePath: "/frames/main-sequence",
    getFrameUrl: (frameNumber: number) =>
      `/frames/main-sequence/frame-${String(frameNumber).padStart(3, "0")}.webp`,
  },
} as const;

export type SiteConfig = typeof siteConfig;
