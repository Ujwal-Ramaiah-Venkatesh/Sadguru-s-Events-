export const BRAND_INFO = {
  name: "Sadguru's",
  fullName: "Sadguru's Event Management",
  shortName: "Sadguru Events",
  tagline: "Davangere • Bespoke Weddings & Catering",
  city: "Davangere",
  region: "Davangere & Central Karnataka",
  address: "Siramagondanahalli, Near Garuda Mahal, Lokikere / Shamanur Road, Davangere, Karnataka 577005",
  serviceHubs: ["Shamanur Road", "SS Layout", "Anjaneya Badavane", "MCC Block", "Siramagondanahalli"],
  hours: "Mon – Sun · 9:00 AM – 8:00 PM",
  rating: "4.9 ★ Rated",
  capacity: "50 – 1,500+ Guests",
  // Replace with official WhatsApp & direct booking number before launch
  phoneDisplay: "+91 98450 00000",
  phoneHref: "tel:+919845000000",
  whatsappNumber: "919845000000",
  email: "bookings@sadguruevents.in",
  instagramHandle: "@sadguru_events__",
  instagramUrl: "https://www.instagram.com/sadguru_events__/",
  logoUrl: "/images/logo-emblem.png",
};

export interface CelebrationCategory {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  image: string;
  description: string;
  startingGuests: string;
}

export const CELEBRATION_CATEGORIES: CelebrationCategory[] = [
  {
    id: "weddings",
    title: "Royal Mandaps & Weddings",
    subtitle: "Muhurtham & Grand Receptions",
    tag: "Signature Weddings",
    image: "/images/temple-mandap-crimson.webp",
    description:
      "Carved antique temple pillars, fresh rose & marigold floral canopies, LED honeycomb reception stages, and full guest hospitality.",
    startingGuests: "200 – 1,500+ Guests",
  },
  {
    id: "naming-cradle",
    title: "Naming & Cradle Ceremonies",
    subtitle: "Namakarana & Family Milestones",
    tag: "Traditional & Intimate",
    image: "/images/naming-cradle-stage.webp",
    description:
      "Hand-adorned wooden cradles framed by warm fairy-light curtains, pastel floral arches, and custom welcome signage.",
    startingGuests: "60 – 350 Guests",
  },
  {
    id: "pooja-welcome",
    title: "Pooja & Welcome Mandalas",
    subtitle: "Ganesh Installations & Grihapravesham",
    tag: "Sacred Decor",
    image: "/images/ganesha-mandala-welcome.webp",
    description:
      "Gold lotus mandala backdrops, silver Ganesha welcoming shrines, betel-leaf lattice dividers, and traditional banana-leaf dining.",
    startingGuests: "50 – 400 Guests",
  },
  {
    id: "birthdays-social",
    title: "Birthdays & Garden Soirées",
    subtitle: "Milestone Parties & Corporate Galas",
    tag: "Custom Themes",
    image: "/images/garden-birthday-arch.webp",
    description:
      "Outdoor lawn balloon arches, marquee LED lettering, bespoke cake pedestals, live culinary counters, and sound production.",
    startingGuests: "40 – 500 Guests",
  },
];

export interface SpotlightSetup {
  id: string;
  category: string;
  title: string;
  location: string;
  image: string;
  summary: string;
  highlights: [string, string, string];
  idealFor: string;
}

export const SPOTLIGHT_SETUPS: SpotlightSetup[] = [
  {
    id: "honeycomb-royal-stage",
    category: "Grand Reception",
    title: "Geometric Honeycomb LED & Chandelier Stage",
    location: "Davangere Convention Hall",
    image: "/images/grand-honeycomb-led-stage.webp",
    summary:
      "Architectural warm-glow honeycomb light wings flanking a lush boxwood center wall, crystal chandeliers, custom couple monogram, and a carved royal sofa.",
    highlights: ["Warm LED Honeycomb Wings", "Twin Crystal Chandeliers", "Custom Monogram & Sofa"],
    idealFor: "Evening Wedding Receptions (400 – 1,200 Guests)",
  },
  {
    id: "sh-emerald-monogram",
    category: "Engagement & Reception",
    title: "Royal Monogram & Boxwood Floral Arch",
    location: "Shamanur Road, Davangere",
    image: "/images/royal-monogram-sh-stage.webp",
    summary:
      "Symmetrical red-and-ivory rose canopy over rich botanical greenery, sculptural gold wire floral stands, and filament glow lighting for crisp portrait photography.",
    highlights: ["Custom Floral Wreath Crest", "Gold Sculptural Stands", "Warm Filament Backdrop"],
    idealFor: "Engagements & Receptions (250 – 800 Guests)",
  },
  {
    id: "naming-cradle-drapes",
    category: "Naming Ceremony",
    title: "Fairy-Light Pleated Drape & Cradle Pavilion",
    location: "SS Layout, Davangere",
    image: "/images/naming-cradle-stage.webp",
    summary:
      "Ivory pleated drapery illuminated with vertical fairy lights, suspended paper-dove accents, fresh pink-and-lavender floral framing, and a carved heritage cradle.",
    highlights: ["Carved Floral Cradle", "Custom Acrylic Name Hoop", "Ivory Fairy-Light Curtain"],
    idealFor: "Namakarana & Baby Naming (80 – 350 Guests)",
  },
  {
    id: "garden-rose-gold",
    category: "Garden Milestone",
    title: "Rose-Gold Lawn Arch & Marquee Letter Stage",
    location: "Davangere Lawn Venue",
    image: "/images/garden-birthday-arch.webp",
    summary:
      "Metallic rose-gold balloon garland paired with dried palm fans, fluted floral plinths, white picket framing, and illuminated marquee name letters on lush turf.",
    highlights: ["Illuminated Marquee Letters", "Rose-Gold Chrome Arch", "Fluted Plinth Styling"],
    idealFor: "1st Birthdays & Outdoor Milestones (50 – 300 Guests)",
  },
  {
    id: "ivory-floral-ring",
    category: "Intimate Reception",
    title: "Ivory Rose Halo & Heritage Seating Stage",
    location: "MCC Block, Davangere",
    image: "/images/ivory-floral-ring-stage.webp",
    summary:
      "Clean ivory pleated curtains framed by a full white-rose circular halo, hanging Edison bulbs, classic pedestal urns, and an intricately carved couple diwan.",
    highlights: ["Full Ivory Rose Halo", "Edison Bulb Accent Trio", "Carved Heritage Diwan"],
    idealFor: "Intimate Receptions & Anniversaries (100 – 400 Guests)",
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Enquiry & Venue Brief",
    description:
      "Share your event date, guest count, and kalyana mantapa or lawn preference across Davangere & surrounding districts.",
  },
  {
    step: "02",
    title: "Concept, Menu & Quote",
    description:
      "Receive curated stage/mandap references, customized Karnataka & multi-cuisine catering menus, and transparent itemized pricing.",
  },
  {
    step: "03",
    title: "Craft & Production",
    description:
      "Our in-house carpentry, floral artists, lighting crew, and culinary chefs prepare every element ahead of schedule.",
  },
  {
    step: "04",
    title: "Seamless Execution",
    description:
      "On-site coordinators oversee setup completion before guests arrive, ensuring stress-free rituals and gracious hospitality.",
  },
];

export interface CeremonyItem {
  id: string;
  title: string;
  kanSubtitle: string;
  image: string;
  description: string;
  inclusions: string[];
}

export const CEREMONY_ITEMS: CeremonyItem[] = [
  {
    id: "muhurtham",
    title: "Traditional Temple Muhurtham",
    kanSubtitle: "Sacred Kalyana Mandapam",
    image: "/images/temple-mandap-pastel.webp",
    description:
      "Hand-carved antique gold and deep ebony temple pillars dressed in fresh peach, crimson, and ivory roses for timeless morning wedding rituals.",
    inclusions: [
      "4-Pillar carved temple mandap structure",
      "Fresh floral top border & corner garlands",
      "Homa kunda seating, brass lamps & aisle runner",
    ],
  },
  {
    id: "reception",
    title: "Grand Evening Reception",
    kanSubtitle: "Stage, Lighting & Hospitality",
    image: "/images/grand-jaali-wedding-stage.webp",
    description:
      "Wide architectural jaali panels, multi-tiered floral framing, ambient chandeliers, and royal couple seating designed for effortless stage photography.",
    inclusions: [
      "30–40 ft custom backdrop & carved diwan",
      "Warm LED uplighting & crystal chandelier accents",
      "Welcome signage, entry arch & guest seating layout",
    ],
  },
  {
    id: "seemantha",
    title: "Seemantha, Haldi & Mehendi",
    kanSubtitle: "Vibrant Daytime Celebrations",
    image: "/images/seemantha-floral-ring.webp",
    description:
      "Cheerful botanical greens, pink-and-white floral rings, custom silhouette medallions, and colorful drapes tailored for daytime family traditions.",
    inclusions: [
      "Circular rose arch & custom theme emblem",
      "Vibrant drape wings & floor seating bolster options",
      "Traditional snack & beverage service coordination",
    ],
  },
  {
    id: "naming",
    title: "Namakarana & Cradle Ceremony",
    kanSubtitle: "First Family Blessings",
    image: "/images/naming-cradle-stage.webp",
    description:
      "Warm fairy-lit ivory backdrops paired with a flower-decked wooden cradle and custom acrylic name reveal hoop for your little one's milestone.",
    inclusions: [
      "Traditional floral-adorned wooden cradle",
      "Custom name hoop & warm fairy-light backdrop",
      "Return gift table styling & family photo zone",
    ],
  },
  {
    id: "pooja",
    title: "Ganesh Welcome & Home Poojas",
    kanSubtitle: "Auspicious Entrance & Shrines",
    image: "/images/ganesha-mandala-welcome.webp",
    description:
      "Gold mandala lattice shrines featuring a silver Ganesha idol, betel-leaf partitions, and crisp floral garlands for kalyana mantapa entrances and homes.",
    inclusions: [
      "Gold mandala panel & silver Ganesha centerpiece",
      "Draped pedestal with fresh white rose border",
      "Eco-friendly foliage lattice welcome wings",
    ],
  },
];

export interface PackageTier {
  id: string;
  name: string;
  badge?: string;
  priceHint: string;
  guestRange: string;
  summary: string;
  features: string[];
  recommended?: boolean;
}

export interface PackageCategory {
  id: string;
  label: string;
  tagline: string;
  tiers: PackageTier[];
}

export const PACKAGE_CATEGORIES: PackageCategory[] = [
  {
    id: "weddings-receptions",
    label: "Weddings & Mandaps",
    tagline: "Complete mandap architecture, reception stages, floral styling & coordination.",
    tiers: [
      {
        id: "wedding-essential",
        name: "Essential",
        priceHint: "Curated Stage & Mandap",
        guestRange: "150 – 350 Guests",
        summary: "Refined floral arch stage or carved mandap for intimate mantapas and halls.",
        features: [
          "Choice of Ivory Floral Halo or Classic Rose Stage",
          "Carved couple sofa + 4 pedestal floral urns",
          "Main entrance welcome arch & Ganesh backdrop",
          "Warm stage lighting & red/green aisle carpet",
          "On-site setup supervision",
        ],
      },
      {
        id: "wedding-signature",
        name: "Signature",
        badge: "Most Popular",
        recommended: true,
        priceHint: "Full Wedding + Reception",
        guestRange: "300 – 800 Guests",
        summary: "End-to-end Muhurtham mandap + grand reception production with bridal car styling.",
        features: [
          "4-Pillar Temple Mandap + Evening Reception Stage",
          "Custom couple monogram wreath & chandelier lighting",
          "Ganesha mandala welcome shrine & pathway styling",
          "1 Bridal / Groom car fresh floral decoration",
          "Dedicated stage & guest hospitality coordinator",
        ],
      },
      {
        id: "wedding-royal",
        name: "Royal All-Inclusive",
        priceHint: "Bespoke Production + Catering",
        guestRange: "500 – 1,500+ Guests",
        summary: "White-glove multi-function wedding management including Seemantha/Haldi & full catering.",
        features: [
          "Grand Honeycomb LED or 40ft Jaali Reception Stage",
          "Pre-wedding Haldi / Mehendi + Muhurtham Mandap",
          "Authentic Karnataka Banana-Leaf Feast & Live Counters",
          "Dual Bridal Cars + VIP lounge & dining hall decor",
          "Full 4-person event & catering management crew",
        ],
      },
    ],
  },
  {
    id: "catering-hospitality",
    label: "Catering & Feasts",
    tagline: "Authentic Davangere & South Indian pure-veg banquets, North Indian spreads & live stations.",
    tiers: [
      {
        id: "catering-essential",
        name: "Essential",
        priceHint: "Traditional Banana-Leaf",
        guestRange: "100 – 300 Guests",
        summary: "Wholesome traditional Karnataka festive meal served with warm hospitality.",
        features: [
          "Welcome drink + 2 traditional sweets (Holige / Payasa)",
          "2 Kosambari, 2 Palya, Sambar, Rasam & Curd Rice",
          "Poori / Chapati with rich festive kurma",
          "Freshly laid plantain leaf & uniformed servers",
          "Hygienic buffet or seated pankti service",
        ],
      },
      {
        id: "catering-signature",
        name: "Signature",
        badge: "Recommended",
        recommended: true,
        priceHint: "Festive Multi-Cuisine",
        guestRange: "250 – 800 Guests",
        summary: "Elevated reception buffet blending Karnataka heritage dishes with live chaat & dessert stations.",
        features: [
          "3 Welcome mocktails + 2 hot crispy starters",
          "Live Davangere Benne Dosa / Chaat counter",
          "North Indian & South Indian main course spread",
          "3 Signature desserts + live Jalebi / Ice Cream",
          "Chafing dish styling, bone-china & dining attendants",
        ],
      },
      {
        id: "catering-royal",
        name: "Royal All-Inclusive",
        priceHint: "Grand Banquet Experience",
        guestRange: "500 – 1,500+ Guests",
        summary: "Multi-session culinary management across Haldi breakfast, Muhurtham lunch & Reception gala.",
        features: [
          "Morning Tiffin + Muhurtham Leaf Lunch + Evening Gala",
          "5 Live culinary stations (Chaat, Italian, South, Tandoor)",
          "Signature dry-fruit sweets & heritage filter coffee bar",
          "Dedicated culinary director & VIP family dining service",
          "Complete dining hall draping & table centerpiece setup",
        ],
      },
    ],
  },
  {
    id: "milestones-home",
    label: "Naming, Birthdays & Home",
    tagline: "Tailored decor & catering for cradles, Seemantha, birthdays & Grihapravesham.",
    tiers: [
      {
        id: "milestone-essential",
        name: "Essential",
        priceHint: "Compact Backdrop Setup",
        guestRange: "40 – 120 Guests",
        summary: "Photo-ready balloon arch or pleated floral ring ideal for home & hall gatherings.",
        features: [
          "Circular floral ring or rose-gold balloon arch",
          "Custom name board or acrylic Happy Birthday / Baby sign",
          "Cake pedestal / cradle floral accent",
          "Warm fairy-light backdrop drape",
          "Same-day installation & teardown",
        ],
      },
      {
        id: "milestone-signature",
        name: "Signature",
        badge: "Most Loved",
        recommended: true,
        priceHint: "Stage + Welcome + Snacks",
        guestRange: "100 – 300 Guests",
        summary: "Complete naming, Seemantha, or garden birthday setup with return-gift & catering options.",
        features: [
          "Full Cradle Pavilion or Garden Marquee Letter Stage",
          "Ganesh welcome easel & entrance balloon/floral pillars",
          "4 Pedestal flower urns + warm ambient uplights",
          "Optional high-tea / festive lunch catering add-on",
          "On-site host assistance during cake / naming ritual",
        ],
      },
      {
        id: "milestone-royal",
        name: "Royal All-Inclusive",
        priceHint: "Full Lawn / Hall Production",
        guestRange: "250 – 600 Guests",
        summary: "Turnkey milestone celebration with custom props, live food counters, sound & photography flow.",
        features: [
          "Bespoke multi-panel themed stage & marquee signage",
          "Seating zones, table centerpieces & welcome hospitality",
          "Full festive buffet + 2 live kid-friendly food stations",
          "MC / Sound system & ambient lighting coordination",
          "Complete turnkey management from start to pack-up",
        ],
      },
    ],
  },
];

export interface ServiceItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  highlights: string[];
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "mandap-architecture",
    category: "Sacred Architecture",
    title: "Carved Temple Mandaps",
    description:
      "Authentic South Indian carved wooden & fiber temple pillars dressed with fresh roses, jasmine, and traditional ceremonial rugs.",
    image: "/images/temple-mandap-pastel.webp",
    highlights: ["Custom floral colour palettes", "Homa-safe flooring & seating", "Fast hall turnaround"],
  },
  {
    id: "stage-production",
    category: "Stage & Floral Design",
    title: "Bespoke Reception Stages",
    description:
      "From modern LED honeycomb wings and crystal chandeliers to lush botanical walls and custom couple monograms.",
    image: "/images/ivory-floral-ring-stage.webp",
    highlights: ["24ft to 45ft wide spans", "Warm portrait-friendly lighting", "Custom acrylic crests"],
  },
  {
    id: "catering-management",
    category: "Culinary & Hospitality",
    title: "Royal Catering & Live Counters",
    description:
      "Authentic Karnataka banana-leaf Sadya, Davangere festive specialties, North Indian spreads, and hygienic live chaat & dosa stations.",
    image: "/images/stage-rose-greenery.webp",
    highlights: ["50 to 1,500+ guest capacity", "Trained uniformed service team", "Custom tasting & menu curation"],
  },
  {
    id: "bridal-car-procession",
    category: "Bridal Arrivals",
    title: "Bridal Car & Entrance Styling",
    description:
      "Fresh gerbera, rose, and tulle bridal car arrangements paired with welcoming Ganesha mandala backdrops at the hall entrance.",
    image: "/images/bridal-car-silver-floral.webp",
    highlights: ["Scratch-safe fresh floral mounts", "Matching mirror & ribbon accents", "On-location morning styling"],
  },
];

export interface BrochureItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  pages: string;
  updated: string;
  coverImage: string;
  summary: string;
  highlights: string[];
  sections: { heading: string; bullets: string[] }[];
}

export const BROCHURES: BrochureItem[] = [
  {
    id: "wedding-decor-lookbook",
    title: "2026 Wedding & Mandap Lookbook",
    subtitle: "Temple Mandaps, Honeycomb LED & Jaali Stages",
    category: "Decor Catalog",
    pages: "Printable Catalog",
    updated: "2026 Edition",
    coverImage: "/images/grand-honeycomb-led-stage.webp",
    summary:
      "Explore our signature temple mandap dimensions, stage width presets, custom couple monogram finishes, and entrance Ganesha installations across Davangere venues.",
    highlights: [
      "4-Pillar Antique Gold & Crimson Temple Mandap",
      "LED Honeycomb & Chandelier Reception Concepts",
      "Bridal Car & Hall Entrance Welcome Suites",
    ],
    sections: [
      {
        heading: "Mandap & Stage Configurations",
        bullets: [
          "12x12 ft & 14x14 ft Carved Temple Mandaps (Crimson or Pastel Rose borders)",
          "24–40 ft Reception Backdrops with Honeycomb LED, Jaali Panels, or Boxwood Walls",
          "Custom Laser-Cut Acrylic Couple Monograms & Royal Carved Diwans",
        ],
      },
      {
        heading: "Entrance & Procession Add-Ons",
        bullets: [
          "Gold Mandala Silver Ganesha Welcome Shrine with Fresh White Roses",
          "Bridal & Groom Car Fresh Floral Bonnet + Tulle Sash Packages",
          "Warm Edison Bulb & Uplight Photography Illumination",
        ],
      },
    ],
  },
  {
    id: "royal-catering-menu",
    title: "Festive Catering & Live Counters Menu",
    subtitle: "Traditional Banana-Leaf Sadya & Grand Buffets",
    category: "Catering Menu",
    pages: "Printable Menu",
    updated: "2026 Edition",
    coverImage: "/images/ganesha-mandala-welcome.webp",
    summary:
      "Curated pure-vegetarian Karnataka festive menus, morning Muhurtham tiffin spreads, Davangere Benne Dosa & chaat counters, and grand reception buffets.",
    highlights: [
      "Traditional Plantain-Leaf Muhurtham Lunch",
      "Live Benne Dosa, Chaat & Filter Coffee Stations",
      "Hygienic Service for 100 to 1,500+ Guests",
    ],
    sections: [
      {
        heading: "Traditional Karnataka Leaf Service",
        bullets: [
          "Welcome Beverage, Saffron Dry-Fruit Payasa & Badam / Obattu Holige",
          "Two Fresh Kosambari, Seasonal Palya, Ambode & Crisp Sandige",
          "Bisibele Bath / Puliyogare, Ghee Annam, Sambar, Rasam & Curd Rice",
        ],
      },
      {
        heading: "Reception Buffet & Live Counters",
        bullets: [
          "Live Davangere Benne Dosa, Pani Puri & Crispy Corn Stations",
          "Paneer & Dal Specialties with Assorted Indian Breads & Veg Dum Biryani",
          "Live Hot Jalebi with Rabri & Artisanal Ice Cream Counter",
        ],
      },
    ],
  },
  {
    id: "milestones-naming-guide",
    title: "Naming, Seemantha & Birthday Guide",
    subtitle: "Cradle Pavilions, Garden Arches & Home Events",
    category: "Family Milestones",
    pages: "Printable Guide",
    updated: "2026 Edition",
    coverImage: "/images/naming-cradle-stage.webp",
    summary:
      "Turnkey styling checklists for Namakarana cradle setups, Seemantha floral rings, outdoor marquee birthday backdrops, and Grihapravesham home poojas.",
    highlights: [
      "Carved Wooden Cradle with Fairy-Light Backdrop",
      "Outdoor Lawn Rose-Gold Balloon & Marquee Letters",
      "Compact Home Ceremony & Return-Gift Styling",
    ],
    sections: [
      {
        heading: "Baby Naming & Seemantha Suites",
        bullets: [
          "Carved Heritage Cradle with Fresh Rose & Orchid Clusters",
          "Custom Acrylic 'You Can Call Us...' Name Reveal Hoop",
          "Pink & Ivory Floral Ring Backdrop with Warm Pendant Bulbs",
        ],
      },
      {
        heading: "Birthday & Lawn Celebrations",
        bullets: [
          "Rose-Gold Chrome Balloon Arch with Dried Palm Fans",
          "Illuminated Marquee Name Letters & Fluted Cake Plinths",
          "Optional High-Tea, Kids Snack Box & Live Cotton Candy Counter",
        ],
      },
    ],
  },
];

export type GalleryCategory =
  | "All"
  | "Weddings & Mandaps"
  | "Receptions"
  | "Naming & Milestones"
  | "Pooja & Bridal Cars";

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  location: string;
  aspect: "landscape" | "portrait";
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Weddings & Mandaps",
  "Receptions",
  "Naming & Milestones",
  "Pooja & Bridal Cars",
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g1",
    src: "/images/grand-honeycomb-led-stage.webp",
    title: "Honeycomb LED & Crystal Chandelier Stage",
    category: "Receptions",
    location: "Davangere",
    aspect: "landscape",
  },
  {
    id: "g2",
    src: "/images/temple-mandap-crimson.webp",
    title: "Crimson & Gold Carved Temple Mandap",
    category: "Weddings & Mandaps",
    location: "Davangere",
    aspect: "portrait",
  },
  {
    id: "g3",
    src: "/images/naming-cradle-stage.webp",
    title: "Fairy-Light Cradle & Naming Pavilion",
    category: "Naming & Milestones",
    location: "SS Layout, Davangere",
    aspect: "landscape",
  },
  {
    id: "g4",
    src: "/images/ganesha-mandala-welcome.webp",
    title: "Silver Ganesha Mandala Welcome Shrine",
    category: "Pooja & Bridal Cars",
    location: "Davangere",
    aspect: "portrait",
  },
  {
    id: "g5",
    src: "/images/royal-monogram-sh-stage.webp",
    title: "SH Monogram Botanical Rose Stage",
    category: "Receptions",
    location: "Shamanur Road, Davangere",
    aspect: "landscape",
  },
  {
    id: "g6",
    src: "/images/garden-birthday-arch.webp",
    title: "Rose-Gold Lawn Birthday & Marquee Setup",
    category: "Naming & Milestones",
    location: "Davangere Lawn",
    aspect: "portrait",
  },
  {
    id: "g7",
    src: "/images/grand-jaali-wedding-stage.webp",
    title: "Grand Multi-Panel Jaali Wedding Stage",
    category: "Weddings & Mandaps",
    location: "Siramagondanahalli, Davangere",
    aspect: "landscape",
  },
  {
    id: "g8",
    src: "/images/temple-mandap-pastel.webp",
    title: "Pastel Rose Carved Temple Mandap",
    category: "Weddings & Mandaps",
    location: "Davangere",
    aspect: "portrait",
  },
  {
    id: "g9",
    src: "/images/seemantha-floral-ring.webp",
    title: "Seemantha Botanical Floral Ring Stage",
    category: "Naming & Milestones",
    location: "Davangere",
    aspect: "landscape",
  },
  {
    id: "g10",
    src: "/images/ivory-floral-ring-stage.webp",
    title: "Ivory Rose Halo Reception Backdrop",
    category: "Receptions",
    location: "MCC Block, Davangere",
    aspect: "landscape",
  },
  {
    id: "g11",
    src: "/images/stage-rose-greenery.webp",
    title: "Red & White Rose Botanical Reception",
    category: "Receptions",
    location: "Davangere",
    aspect: "landscape",
  },
  {
    id: "g12",
    src: "/images/bridal-car-silver-floral.webp",
    title: "Fresh Gerbera & Tulle Bridal Car",
    category: "Pooja & Bridal Cars",
    location: "Davangere",
    aspect: "portrait",
  },
  {
    id: "g13",
    src: "/images/bridal-car-classic-white.webp",
    title: "Traditional Crimson & Rose Wedding Car",
    category: "Pooja & Bridal Cars",
    location: "Davangere",
    aspect: "portrait",
  },
];

export interface Testimonial {
  id: string;
  name: string;
  event: string;
  location: string;
  rating: number;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Lajana Kumar & Aishwarya Family",
    event: "Wedding & Reception",
    location: "Shamanur Road, Davangere",
    rating: 5,
    quote:
      "Sadguru's team transformed the entire mantapa overnight. The floral stage, lighting, and morning mandap transition were completely stress-free for both families.",
  },
  {
    id: "t2",
    name: "Rishav & Risha Parents",
    event: "Naming Ceremony & Lunch",
    location: "SS Layout, Davangere",
    rating: 5,
    quote:
      "The wooden cradle with fairy lights and custom name hoop looked magical in every photograph. Guests still talk about the warm hospitality and traditional lunch.",
  },
  {
    id: "t3",
    name: "Deepashiv Family",
    event: "Outdoor Birthday Celebration",
    location: "Siramagondanahalli, Davangere",
    rating: 5,
    quote:
      "From the rose-gold arch and marquee letters on the lawn to timely setup and snack service, everything was delivered exactly as promised with zero hidden costs.",
  },
];
