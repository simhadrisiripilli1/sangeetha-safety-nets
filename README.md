# Sangeetha Safety Nets — Cinematic Web Experience

*Protection Without Compromise.*

A luxury architectural, scroll-controlled cinematic website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP ScrollTrigger**, **Lenis**, and an aspect-ratio-preserving **HTML5 Canvas** sequence engine.

## Highlights

- **120-Frame Scroll-Controlled Cinema** (`src/components/HeroSequence.tsx`) following the natural sequence of the uploaded drone clip:
  - `001 – 040` — Grand Apartment Reveal (*"Every Home Deserves Protection."*)
  - `041 – 096` — Safety Net Close-Up & Technology (*"Strength in Every Detail."*)
  - `097 – 120` — Smooth Cross-Dissolve into Family & Child Safety (*"Peace of Mind Begins at Home."*)
- **Progressive Memory-Safe Preloader** (`src/lib/preload.ts`) tuned for 8 GB RAM desktops and mobile devices, with nearest-loaded-frame fallback and reduced-motion support.
- **Complete 11-Service Architectural Directory** (`src/data/services.ts`) with interactive filtering, sticky desktop preview, mobile accordion expansion, and one-click enquiry pre-selection.
- **Honest Asset Discipline**: Original ZIP archive is preserved untouched. Missing photos (staircase, window, pigeon protection, invisible grills, institutional/commercial, and before/after comparison pair) use clearly labelled replaceable slots instead of misrepresented imagery.
- **Typographic Brand Wordmark** (`src/components/BrandWordmark.tsx`) with zero invented logo symbols.
- **Working Enquiry Form & API Route** (`src/app/api/enquiry/route.ts`) + configurable WhatsApp button (`src/components/WhatsAppFloat.tsx`).

## Running Locally

```bash
npm.cmd install
npm.cmd run extract-frames   # Extracts & optimizes 120 WebP frames into public/frames/main-sequence/
npm.cmd run dev              # Starts development server at http://localhost:3000
```

For a production build:

```bash
npm.cmd run typecheck
npm.cmd run build
npm.cmd start
```

## Replacing Placeholders

1. **Business contact details & WhatsApp number:** Edit `src/config/site.ts`.
   - Set `contact.whatsappNumberPlaceholder` to digits only in international format (e.g. `"91XXXXXXXXXX"`) to activate direct WhatsApp chats.
   - Update `phoneDisplay`, `emailDisplay`, `addressDisplay`, `serviceHoursDisplay`, `serviceAreasDisplay`, and `social` URLs.
2. **Real project photos:** Place images in `public/images/` and update `imageSrc` / `isActualAsset: true` inside `src/data/services.ts` and `src/data/gallery.ts` (and swap `<ReplaceableImageSlot />` inside `src/components/HomeProtection.tsx` and `src/components/PigeonProtection.tsx`).
3. **Live enquiry delivery:** Wire `src/app/api/enquiry/route.ts` to your preferred email/CRM service (Resend, SMTP, Formspree, Google Sheets, etc.).
