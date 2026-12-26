import { Compass, Layers, Ruler, Shield } from "lucide-react";

const PILLARS = [
  {
    number: "01",
    icon: Layers,
    title: "Thoughtful Material Selection",
    body: "We help you choose netting suited to the specific opening, exposure, and daily use of your residence or facility — focusing on longevity and clean appearance without inflated claims.",
  },
  {
    number: "02",
    icon: Ruler,
    title: "Measured to Your Architecture",
    body: "Every balcony, staircase, window, or duct has its own geometry. We measure edges carefully so lines stay taut, balanced, and respectful of your facade.",
  },
  {
    number: "03",
    icon: Compass,
    title: "Clean, Finished Fixing Points",
    body: "Neat anchor placement and tidy perimeter alignment matter just as much as the net itself. We aim for disciplined workmanship at every corner.",
  },
  {
    number: "04",
    icon: Shield,
    title: "Calm, Respectful Installation",
    body: "Our process keeps living spaces orderly from initial site check to final walkthrough, leaving behind quiet protection you can live comfortably with.",
  },
];

export function WhyUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="relative border-t border-[#C6C9CC]/12 bg-[#07111F] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-[#00A878]">
              Why Sangeetha Safety Nets
            </p>
            <h2
              id="why-us-heading"
              className="mt-4 font-serif text-[clamp(2.4rem,4.6vw,4rem)] font-light leading-[1.04] text-[#F7F7F3]"
            >
              Built on Quiet Precision.
            </h2>
            <p className="mt-6 max-w-md font-sans text-sm leading-relaxed text-[#C6C9CC]/82 sm:text-[15px]">
              Great safety installation should never shout. It should align cleanly with
              the home you already love, preserve daylight, and bring reassuring order to
              every opening.
            </p>
            <p className="mt-5 font-sans text-[11px] leading-relaxed text-[#C6C9CC]/52">
              Note: We do not publish unverified certifications or fabricated performance
              ratings. Detailed material options are shared during site consultation.
            </p>
          </div>

          <div className="grid gap-px bg-[#C6C9CC]/14 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map(({ number, icon: Icon, title, body }) => (
              <div
                key={number}
                className="group flex flex-col justify-between bg-[#07111F] p-8 transition-colors duration-500 hover:bg-[#0D1A2B]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans text-[10px] tabular-nums tracking-[0.24em] text-[#00A878]">
                    {number}
                  </span>
                  <Icon
                    className="h-4 w-4 text-[#C6C9CC]/50 transition-colors duration-300 group-hover:text-[#00A878]"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="mt-12">
                  <h3 className="font-serif text-2xl font-light text-[#F7F7F3]">
                    {title}
                  </h3>
                  <p className="mt-3 font-sans text-xs leading-relaxed text-[#C6C9CC]/78 sm:text-[13px]">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
