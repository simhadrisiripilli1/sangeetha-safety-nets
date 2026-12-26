export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  group: "Scene Stills" | "Replaceable Slots";
  tag: string;
  imageSrc: string | null;
  caption: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "still-tower",
    title: "Golden-Hour Residential Approach",
    subtitle: "Extracted Frame 001 — Uploaded Sequence",
    group: "Scene Stills",
    tag: "Grand Reveal",
    imageSrc: "/frames/main-sequence/frame-001.webp",
    caption:
      "Wide architectural establishing frame from the uploaded cinematic sequence showing a modern residential high-rise at sunset.",
  },
  {
    id: "still-balcony-mid",
    title: "Integrated Balcony Perspective",
    subtitle: "Extracted Frame 048 — Uploaded Sequence",
    group: "Scene Stills",
    tag: "Balcony Approach",
    imageSrc: "/frames/main-sequence/frame-048.webp",
    caption:
      "Mid-range drone perspective revealing the enclosed corner balcony alongside neighbouring glass facades.",
  },
  {
    id: "still-detail",
    title: "Mesh & Perimeter Fixing Study",
    subtitle: "Extracted Frame 075 — Uploaded Sequence",
    group: "Scene Stills",
    tag: "Detail Study",
    imageSrc: "/frames/main-sequence/frame-075.webp",
    caption:
      "Close-up visual highlighting crisp grid tension, corner rope alignment, and clean fixing points along the balcony edge.",
  },
  {
    id: "still-family",
    title: "Calm Family Living Interior",
    subtitle: "Extracted Frame 120 — Uploaded Sequence",
    group: "Scene Stills",
    tag: "Family Safety",
    imageSrc: "/frames/main-sequence/frame-120.webp",
    caption:
      "Interior storytelling frame depicting supervised indoor play with natural light streaming through the living room.",
  },
  {
    id: "slot-pigeon",
    title: "Pigeon Protection Installation",
    subtitle: "Slot Awaiting Actual Project Photograph",
    group: "Replaceable Slots",
    tag: "Upload Slot 01",
    imageSrc: null,
    caption:
      "Reserved placeholder — replace with a real completed pigeon protection photo (never misrepresented as completed work).",
  },
  {
    id: "slot-staircase",
    title: "Staircase & Window Protection",
    subtitle: "Slot Awaiting Actual Project Photograph",
    group: "Replaceable Slots",
    tag: "Upload Slot 02",
    imageSrc: null,
    caption:
      "Reserved placeholder — replace with genuine staircase or window safety-net installation photography.",
  },
  {
    id: "slot-invisible-grill",
    title: "Invisible Grill Elevation",
    subtitle: "Slot Awaiting Actual Project Photograph",
    group: "Replaceable Slots",
    tag: "Upload Slot 03",
    imageSrc: null,
    caption:
      "Reserved placeholder — replace with genuine completed invisible grill photography when available.",
  },
  {
    id: "slot-commercial",
    title: "Terrace, Sports & Institutional",
    subtitle: "Slot Awaiting Actual Project Photograph",
    group: "Replaceable Slots",
    tag: "Upload Slot 04",
    imageSrc: null,
    caption:
      "Reserved placeholder — replace with verified campus, commercial, duct, or sports-net project images.",
  },
];
