export interface SafetyService {
  id: string;
  number: string;
  title: string;
  category: "Residential" | "Architectural" | "Institutional" | "Commercial";
  shortDescription: string;
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
  imageLabel: string;
  isActualAsset: boolean;
}

export const safetyServices: SafetyService[] = [
  {
    id: "child-safety-nets",
    number: "01",
    title: "Child Safety Nets",
    category: "Residential",
    shortDescription:
      "Discreet, neatly tensioned nylon safety barriers tailored for family apartments to help protect balconies, open ledges, and interior elevations.",
    highlights: [
      "Clean edge finishing",
      "Preserves daylight & airflow",
      "Suited for supervised family homes",
    ],
    imageSrc: "/images/services/child-safety-nets.webp",
    imageAlt:
      "Modern high-rise apartment balcony at golden hour with a neatly tensioned translucent nylon child safety net spanning from ceiling soffit to railing",
    imageLabel: "Illustrative visual — Child safety net",
    isActualAsset: false,
  },
  {
    id: "balcony-safety-nets",
    number: "02",
    title: "Balcony Safety Nets",
    category: "Residential",
    shortDescription:
      "Architectural perimeter netting designed to integrate harmoniously with modern glass railings, recessed ledges, and high-rise facades.",
    highlights: [
      "Minimal visual footprint",
      "Full-height perimeter coverage",
      "Neat corner alignment",
    ],
    imageSrc: "/images/services/balcony-safety-nets.webp",
    imageAlt:
      "Luxury contemporary apartment balcony at dusk overlooking a city skyline with a transparent tensioned protective safety net secured cleanly along the perimeter",
    imageLabel: "Illustrative visual — Balcony safety net",
    isActualAsset: false,
  },
  {
    id: "window-safety-nets",
    number: "03",
    title: "Window Safety Nets",
    category: "Residential",
    shortDescription:
      "Tailored window enclosure netting that welcomes natural cross-ventilation while adding a calm layer of everyday residential safety.",
    highlights: [
      "Custom-measured openings",
      "Maintains ventilation",
      "Carefully aligned anchors",
    ],
    imageSrc: "/images/services/window-safety-nets.webp",
    imageAlt:
      "Close-up of a dark anodized residential apartment window fitted with a discreet tensioned nylon safety net casting soft sunlight shadows onto sheer linen curtains",
    imageLabel: "Illustrative visual — Window safety net",
    isActualAsset: false,
  },
  {
    id: "staircase-safety-nets",
    number: "04",
    title: "Staircase Safety Nets",
    category: "Residential",
    shortDescription:
      "Vertical void and handrail protection for duplex homes, villas, and multi-level interiors where open staircases meet daily family life.",
    highlights: [
      "Suited for open stairwells",
      "Follows architectural slope",
      "Clean interior finish",
    ],
    imageSrc: "/images/services/staircase-safety-nets.webp",
    imageAlt:
      "Elegant modern duplex interior staircase with floating oak treads and a finely tensioned discreet protective safety net spanning vertically across the stairwell void",
    imageLabel: "Illustrative visual — Staircase safety net",
    isActualAsset: false,
  },
  {
    id: "pigeon-protection-nets",
    number: "05",
    title: "Pigeon Protection Nets",
    category: "Residential",
    shortDescription:
      "Humane bird-exclusion netting that keeps balconies, AC ledges, and open niches clean while keeping pigeons safely outside the space.",
    highlights: [
      "Humane exclusion barrier",
      "Helps keep ledges clean",
      "Discreet facade integration",
    ],
    imageSrc: "/images/services/pigeon-protection-nets.webp",
    imageAlt:
      "Spotless modern high-rise balcony enclosed by a fine bird-exclusion safety net with two healthy pigeons perched calmly outside on the exterior stone ledge",
    imageLabel: "Illustrative visual — Humane bird exclusion",
    isActualAsset: false,
  },
  {
    id: "terrace-safety-nets",
    number: "06",
    title: "Terrace Safety Nets",
    category: "Residential",
    shortDescription:
      "Expansive perimeter protection for rooftop terraces, penthouses, and open sky-decks without boxing in the horizon.",
    highlights: [
      "Open-sky visibility",
      "Tailored parapet mounting",
      "Large-span planning",
    ],
    imageSrc: "/images/services/terrace-safety-nets.webp",
    imageAlt:
      "Spacious luxury penthouse rooftop terrace at twilight protected by discreet perimeter safety netting on matte-black posts above parapet walls overlooking the skyline",
    imageLabel: "Illustrative visual — Terrace safety net",
    isActualAsset: false,
  },
  {
    id: "invisible-grills",
    number: "07",
    title: "Invisible Grills",
    category: "Architectural",
    shortDescription:
      "Sleek, minimal cable-based barrier alternatives suited for contemporary apartments that prioritize unobstructed skyline views.",
    highlights: [
      "Ultra-slim profile",
      "Modern facade harmony",
      "Custom vertical or horizontal layout",
    ],
    imageSrc: "/images/services/invisible-grills.webp",
    imageAlt:
      "Modern luxury apartment floor-to-ceiling window opening fitted with discreet vertical ultra-slim brushed stainless-steel invisible grill cables overlooking a twilight skyline",
    imageLabel: "Illustrative visual — Invisible grill cables",
    isActualAsset: false,
  },
  {
    id: "sports-nets",
    number: "08",
    title: "Sports Nets",
    category: "Institutional",
    shortDescription:
      "Dedicated boundary and enclosure netting for residential practice zones, rooftop turfs, courts, and training facilities.",
    highlights: [
      "Custom court dimensions",
      "Ball-containment focus",
      "Neat perimeter rigging",
    ],
    imageSrc: "/images/services/sports-nets.webp",
    imageAlt:
      "Professional multi-sport rooftop turf court arena at dusk enclosed by tall dark tensioned protective containment sports netting under architectural LED floodlights",
    imageLabel: "Illustrative visual — Sports enclosure net",
    isActualAsset: false,
  },
  {
    id: "school-college-safety-nets",
    number: "09",
    title: "School and College Safety Nets",
    category: "Institutional",
    shortDescription:
      "Thoughtfully planned corridor, stairwell, balcony, and open-ground netting designed for educational campuses and student areas.",
    highlights: [
      "Campus-wide layout planning",
      "Corridor & atrium coverage",
      "Minimal disruption scheduling",
    ],
    imageSrc: "/images/services/school-college-safety-nets.webp",
    imageAlt:
      "Contemporary school and college campus covered multi-purpose sports court enclosed by tall dark protective perimeter safety netting in warm afternoon light",
    imageLabel: "Illustrative visual — Campus safety net",
    isActualAsset: false,
  },
  {
    id: "industrial-commercial-safety-nets",
    number: "10",
    title: "Industrial and Commercial Safety Nets",
    category: "Commercial",
    shortDescription:
      "Practical safety netting solutions tailored for warehouses, commercial towers, loading zones, and large utility elevations.",
    highlights: [
      "Site-assessed coverage",
      "Scalable installation planning",
      "Clean operational handover",
    ],
    imageSrc: "/images/services/industrial-commercial-safety-nets.webp",
    imageAlt:
      "Modern high-bay commercial atrium and industrial interior featuring steel trusses and mezzanine walkways fitted with tightly rigged overhead protective safety netting",
    imageLabel: "Illustrative visual — Commercial safety net",
    isActualAsset: false,
  },
  {
    id: "duct-parking-protection-nets",
    number: "11",
    title: "Duct and Parking Protection Nets",
    category: "Commercial",
    shortDescription:
      "Overhead shaft, utility duct, and parking area protection helping prevent debris and keeping shared apartment spaces orderly.",
    highlights: [
      "Covers open ventilation ducts",
      "Cleaner parking bays",
      "Custom shaft fitting",
    ],
    imageSrc: "/images/services/duct-parking-protection-nets.webp",
    imageAlt:
      "Sleek modern apartment covered parking structure and architectural ventilation light-well shaft fitted with taut dark protective netting across the overhead opening",
    imageLabel: "Illustrative visual — Duct & parking net",
    isActualAsset: false,
  },
];
