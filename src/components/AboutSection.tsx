import { siteConfig } from "@/config/site";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-[#C6C9CC]/12 bg-[#07111F] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-[#00A878]">
              About the Brand
            </p>
            <h2
              id="about-heading"
              className="mt-4 font-serif text-[clamp(2.4rem,4.6vw,4.1rem)] font-light leading-[1.04] text-[#F7F7F3]"
            >
              Protection Shaped Around Real Living.
            </h2>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <p className="font-serif text-[clamp(1.35rem,2.3vw,1.9rem)] font-light leading-snug text-[#F7F7F3]/92">
              {siteConfig.brand.name} believes home protection should feel seamless —
              safeguarding balconies, windows, staircases, and shared spaces without
              sacrificing light, air, or architectural calm.
            </p>
            <p className="font-sans text-sm leading-relaxed text-[#C6C9CC]/80 sm:text-[15px]">
              Whether enclosing a family apartment balcony, keeping open utility ledges
              clean through humane pigeon protection, or planning safety coverage across
              terraces, schools, and commercial buildings, our approach begins by listening
              to how the space is used every day.
            </p>

            <div className="grid gap-8 border-t border-[#C6C9CC]/14 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#00A878]">
                  Philosophy
                </p>
                <p className="mt-2 font-sans text-xs leading-relaxed text-[#C6C9CC]/80">
                  Subtle, disciplined installation that respects the beauty of your home.
                </p>
              </div>
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#00A878]">
                  Scope
                </p>
                <p className="mt-2 font-sans text-xs leading-relaxed text-[#C6C9CC]/80">
                  Residential, institutional, sports, industrial, and commercial spaces.
                </p>
              </div>
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#00A878]">
                  Company Details
                </p>
                <p className="mt-2 font-sans text-xs leading-relaxed text-[#C6C9CC]/62">
                  [YEARS OF EXPERIENCE / TEAM STORY — PLACEHOLDER]
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
