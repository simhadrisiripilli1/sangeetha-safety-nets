export interface StoryBeat {
  id: string;
  eyebrow: string;
  headline: string;
  body: string;
  secondaryNote?: string;
  /** Scroll progress range inside the pinned canvas sequence (0..1) */
  start: number;
  end: number;
  /** Approximate frame range corresponding to this beat */
  frameRange: string;
  align: "left" | "right" | "center";
  /** Optional subtle callouts shown during the close-up hold */
  callouts?: Array<{
    label: string;
    detail: string;
    top: string;
    left: string;
  }>;
}

/**
 * Follows the natural cinematic sequence of the uploaded 120-frame clip:
 *   001–040  Grand Apartment Reveal
 *   041–096  Safety Net Close-Up & Technology
 *   097–120  Cross-Dissolve into Family & Child Safety
 */
export const storyBeats: StoryBeat[] = [
  {
    id: "grand-reveal",
    eyebrow: "01 — The Grand Reveal",
    headline: "Every Home Deserves Protection.",
    body: "Thoughtfully designed safety solutions for the spaces that matter most — preserving open air, golden light, and clean architectural lines.",
    start: 0.12,
    end: 0.34,
    frameRange: "Frames 001 – 040",
    align: "left",
  },
  {
    id: "technology",
    eyebrow: "02 — The Technology",
    headline: "Strength in Every Detail.",
    body: "Dependable protection starts with choosing suitable net materials for the environment, thoughtful perimeter planning, and neatly finished fixing points handled by trained installers.",
    secondaryNote:
      "Site-specific recommendations are provided after inspection — without exaggerated claims.",
    start: 0.42,
    end: 0.72,
    frameRange: "Frames 041 – 096",
    align: "left",
    callouts: [
      {
        label: "Uniform Mesh Alignment",
        detail: "Tensioned neatly to keep outward views unobstructed.",
        top: "30%",
        left: "56%",
      },
      {
        label: "Perimeter Fixing Points",
        detail: "Clean, carefully finished anchors along structural edges.",
        top: "64%",
        left: "44%",
      },
    ],
  },
  {
    id: "family-safety",
    eyebrow: "03 — Family & Child Safety",
    headline: "Peace of Mind Begins at Home.",
    body: "When balconies, windows, and staircases are thoughtfully enclosed, families can enjoy calm, bright indoor living together while parents relax nearby.",
    secondaryNote:
      "Safety nets act as a passive barrier — children should always play indoors under adult supervision and never climb or lean on netting.",
    start: 0.78,
    end: 0.99,
    frameRange: "Frames 097 – 120",
    align: "right",
  },
];
