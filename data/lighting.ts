import type { PendantLamp } from "@/components/ui/pendant-lamp-rail";

export type LightingCategorySlug = string;

export interface LightingCategory {
  slug: LightingCategorySlug;
  name: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  image: string;
  itemCount: number;
  featuredRoom: string;
  tags: string[];
}

export interface BrandPartner {
  id: string;
  name: string;
  origin: string;
  specialty: string;
  warranty: string;
  tier: "Flagship Partner" | "Authorized Distributor" | "Architectural Line";
  logoUrl?: string;
}

export interface LightingProduct {
  id: string;
  name: string;
  category: LightingCategorySlug;
  brand: string;
  priceLkr: number;
  wattage: string;
  kelvin: "2700K Warm" | "3000K Warm White" | "4000K Neutral" | "6500K Daylight" | "Tri-Tone CCT";
  ipRating: string;
  finish: string;
  dimensions: string;
  warranty: string;
  image: string;
  badge?: string;
  isCutout?: boolean;
  featured?: boolean;
  inShowroom: boolean;
  description: string;
  applications: string[];
}

export interface ShowroomHoursSlot {
  days: string;
  time: string;
}

export interface ShowroomInfo {
  brandName: string;
  tagline: string;
  town: string;
  district: string;
  country: string;
  addressLine1: string;
  addressLine2: string;
  plusCode: string;
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  googleReviewsUrl: string;
  googleWriteReviewUrl: string;
  hours: ShowroomHoursSlot[];
  serviceAreas: string[];
}

export const SHOWROOM_INFO: ShowroomInfo = {
  brandName: "Final Touch",
  tagline: "Architectural & Home Lighting Atelier",
  town: "Dharga Town",
  district: "Kalutara District, Western Province",
  country: "Sri Lanka",
  addressLine1: "Mathugama Road, Dharga Town 12090",
  addressLine2: "Aluthgama – Mathugama Corridor, Sri Lanka",
  plusCode: "C2R7+G3R",
  phoneDisplay: "+94 77 984 1922",
  whatsappNumber: "94779841922",
  email: "hello@finaltouchlighting.lk",
  googleReviewsUrl:
    "https://www.google.com/search?q=Final+Touch+Dharga+Town#lrd=0x3ae22dd447555033:0x2c67b1af2263efc1,1,,,,",
  googleWriteReviewUrl:
    "https://www.google.com/search?q=Final+Touch+Dharga+Town#lrd=0x3ae22dd447555033:0x2c67b1af2263efc1,3,,,,",
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 7:30 PM" },
    { days: "Sunday", time: "10:00 AM – 4:00 PM" },
  ],
  serviceAreas: [
    "Dharga Town",
    "Aluthgama",
    "Beruwala",
    "Bentota",
    "Kalutara",
    "Mathugama",
    "Payagala",
    "Islandwide Delivery",
  ],
};

export function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString("en-US")}`;
}

export const BRAND_PARTNERS: BrandPartner[] = [
  {
    id: "orange",
    name: "Orange Electric",
    origin: "Sri Lanka",
    specialty: "LED Panels, Bulbs & Architectural Switches",
    warranty: "Up to 3-Year Warranty",
    tier: "Flagship Partner",
  },
  {
    id: "philips",
    name: "Philips Lighting",
    origin: "Netherlands",
    specialty: "Precision Downlights & Smart Living LEDs",
    warranty: "Official Signify Warranty",
    tier: "Flagship Partner",
  },
  {
    id: "osram",
    name: "OSRAM",
    origin: "Germany",
    specialty: "High-CRI Architectural & Strip Drivers",
    warranty: "2-Year Manufacturer Cover",
    tier: "Authorized Distributor",
  },
  {
    id: "kevilton",
    name: "Kevilton",
    origin: "Sri Lanka",
    specialty: "Residential Downlights & Modular Dimmers",
    warranty: "2-Year Local Replacement",
    tier: "Flagship Partner",
  },
  {
    id: "opple",
    name: "Opple Lighting",
    origin: "Global",
    specialty: "Minimalist Ceiling & Linear Kitchen Bars",
    warranty: "2-Year Warranty",
    tier: "Authorized Distributor",
  },
  {
    id: "eglo",
    name: "EGLO",
    origin: "Austria",
    specialty: "Designer Chandeliers, Pendants & Light Shades",
    warranty: "Architectural Import",
    tier: "Architectural Line",
  },
  {
    id: "panasonic",
    name: "Panasonic",
    origin: "Japan",
    specialty: "IP65 Weatherproof Garden & Bath Luminaires",
    warranty: "3-Year Warranty",
    tier: "Authorized Distributor",
  },
  {
    id: "schneider",
    name: "Schneider Electric",
    origin: "France",
    specialty: "Dimming Controls & Architectural Plates",
    warranty: "Official Protection",
    tier: "Architectural Line",
  },
];

export const HERO_PENDANT_LAMPS: PendantLamp[] = [
  {
    id: "enamel-dome-forest",
    name: "Noir & Emerald Enamel Dome",
    drop: 0.62,
    glow: "#F7C57A",
    description:
      "Spun steel dome in deep botanical enamel with a high-reflectance white inner diffuser for dining tables.",
    details: ["E27 · 8W Warm Filament", "Ø 38 cm shade", "EGLO Architectural"],
    image:
      "https://cdn.21st.dev/assets/mirror/fc/fcfdfbf3d62f14d97eb23453aa9fe6772f7c09b521226442621e4f187d79b4d6.webp",
    imageOn:
      "https://cdn.21st.dev/assets/mirror/2d/2d2990c7f5d56e69848237695a204baf6a366d180facb94c62b78cdc3e37dd13.webp",
  },
  {
    id: "crystal-globe-clear",
    name: "Hand-Blown Brass & Glass Globe",
    drop: 0.9,
    glow: "#FFD591",
    description:
      "Mouth-blown clear borosilicate orb paired with a solid brushed brass gallery for stairwells and foyers.",
    details: ["E27 · 6W Amber LED", "Ø 25 cm orb", "Solid brass collar"],
    image:
      "https://cdn.21st.dev/assets/mirror/ba/ba2f12a44156865baeb4c1173a7d320384edc5156dcaf1d4e44e684ae780ba57.webp",
    imageOn:
      "https://cdn.21st.dev/assets/mirror/a5/a55502eb9cf6cac0bd52969eb61bb546a478e861f3568aad6875e4dad5c03f6e.webp",
  },
  {
    id: "kitchen-cone-brass",
    name: "Brushed Brass Island Cone",
    drop: 0.74,
    glow: "#F5B962",
    description:
      "Focused architectural brass cone engineered to cast crisp, glare-free pools across kitchen stone islands.",
    details: ["GU10 · 7W CRI90+", "Ø 22 × 34 cm", "Kitchen task beam"],
    image:
      "https://cdn.21st.dev/assets/mirror/96/968b92c5f3adc4a3f45d627f339fa2c4017a70a0d57f7c68b8a0c5b4ace6aef3.webp",
    imageOn:
      "https://cdn.21st.dev/assets/mirror/cc/cc2aa1c7f32e04bc950f63274f28986c573a8ad2c27f84eef148191a1178d424.webp",
  },
  {
    id: "rattan-weave-tropical",
    name: "Ceylon Rattan Bell Shade",
    drop: 1.0,
    glow: "#F0AE5B",
    description:
      "Woven natural cane bell shade casting organic lattice shadows across verandas, villas, and tea lounges.",
    details: ["E27 · 9W 2700K LED", "Ø 45 cm bell", "Handwoven cane"],
    image:
      "https://cdn.21st.dev/assets/mirror/12/1237597f711ee8334bad09432954cf04fe8cc104877dece6d0986441e59030a9.webp",
    imageOn:
      "https://cdn.21st.dev/assets/mirror/39/394b02f1dff0096ebace53699c42c4d817dfffd5aff943d888454a83036ce1fb.webp",
  },
  {
    id: "washi-lantern-sphere",
    name: "Soft Diffused Lantern Sphere",
    drop: 0.68,
    glow: "#FFE4B5",
    description:
      "Weightless pleated paper shade over bamboo ribs delivering gentle 360-degree ambient bedroom light.",
    details: ["E27 · 7W Dim-to-Warm", "Ø 40 cm sphere", "2700K Cozy Glow"],
    image:
      "https://cdn.21st.dev/assets/mirror/dd/dd85e367f381884fa9147495c1025af4faed8a2f7ec1bc3cd82bbdc9a3c2815b.webp",
    imageOn:
      "https://cdn.21st.dev/assets/mirror/a9/a9e6b40b11b3abca1a39acd32489b66f6094f3ecb5361862c16a1d36599ad60c.webp",
  },
  {
    id: "concrete-ash-cone",
    name: "Cast Ash Concrete Pendant",
    drop: 0.86,
    glow: "#F9CE8C",
    description:
      "Architectural cast stone outer shell with a luminous pale inner coat for modern industrial interiors.",
    details: ["E27 · 10W Neutral LED", "Ø 40 cm shade", "OSRAM driver ready"],
    image:
      "https://cdn.21st.dev/assets/mirror/a8/a89caec23d33213a849f40b76789ead7c88f0c2d91eb7e91e60987c72e566032.webp",
    imageOn:
      "https://cdn.21st.dev/assets/mirror/b1/b17f53b4eb8ff9d544bc2ce66802e46c7134d760cd225f9059aec2f7799ffbb7.webp",
  },
  {
    id: "fluted-opal-vanity",
    name: "Fluted Opal Glass Drop",
    drop: 0.58,
    glow: "#FFE1AF",
    description:
      "Ribbed satin opal glass cylinder ideal beside bedside tables or framing architectural vanity mirrors.",
    details: ["E27 · 6W CRI92 LED", "Ø 18 × 22 cm", "Zero-glare opal"],
    image:
      "https://cdn.21st.dev/assets/mirror/14/14f8418ed6724766526e9d3efb7130163b8f6bc8cd784452ea4afdcaa980d818.webp",
    imageOn:
      "https://cdn.21st.dev/assets/mirror/14/141699616e79db6eeb2667ff7dcd106822e1cb408dd4ea2c7fe5c42fa52b957f.webp",
  },
  {
    id: "copper-bell-atelier",
    name: "Spun Copper Atelier Bell",
    drop: 0.8,
    glow: "#F7B668",
    description:
      "Mirror-spun copper exterior with bright white enamel interior, bringing sculptural warmth to living spaces.",
    details: ["E27 · 12W Smart CCT", "Ø 36 cm bell", "Showroom Signature"],
    image:
      "https://cdn.21st.dev/assets/mirror/3d/3d6d7c813c8d408fff25a92204f49cfcfa3cdf445e27b21b350c666177380c47.webp",
    imageOn:
      "https://cdn.21st.dev/assets/mirror/bf/bf643df2bd7d8eb4af9aeeffa53c5ff6dca49f702b88bde2a584697ca82aa862.webp",
  },
];

export const LIGHTING_CATEGORIES: LightingCategory[] = [
  {
    slug: "chandeliers",
    name: "Chandeliers",
    shortLabel: "Chandeliers",
    subtitle: "Foyers, stairwells & double-height living spaces",
    description:
      "Architectural crystal rings, brushed brass cascades, and bespoke grand-scale centerpieces tailored for modern Sri Lankan homes and villas.",
    image: "/images/chandelier-brass.jpg",
    itemCount: 3,
    featuredRoom: "Living & Foyer",
    tags: ["Crystal & Brass", "Custom Drops"],
  },
  {
    slug: "led-ceiling",
    name: "House & Ceiling LEDs",
    shortLabel: "LED & Ceiling",
    subtitle: "Recessed downlights, cove strips & surface panels",
    description:
      "Surge-protected house LEDs, high-CRI anti-glare spotlights, and continuous architectural cove lighting from Orange Electric, Philips, and OSRAM.",
    image: "/images/led-ceiling-living.jpg",
    itemCount: 3,
    featuredRoom: "Whole House",
    tags: ["Orange & Philips", "Surge Protected"],
  },
  {
    slug: "light-shades",
    name: "Light Shades & Pendants",
    shortLabel: "Light Shades",
    subtitle: "Smoked glass, rattan, linen & brushed metal shades",
    description:
      "Replaceable designer shades, dining pendants, and textured wall sconces that soften rooms with layered architectural warmth.",
    image: "/images/wall-sconce-brass.jpg",
    itemCount: 3,
    featuredRoom: "Dining & Bedroom",
    tags: ["Rattan & Glass", "Wall Sconces"],
  },
  {
    slug: "kitchen-lights",
    name: "Kitchen Lights",
    shortLabel: "Kitchen Lights",
    subtitle: "Linear island pendants & under-cabinet task bars",
    description:
      "Shadow-free countertop illumination, brushed brass island bars, and crisp neutral-white linear profiles crafted for modern kitchens.",
    image: "/images/kitchen-island-light.jpg",
    itemCount: 2,
    featuredRoom: "Island & Pantry",
    tags: ["Linear Islands", "Under-Cabinet"],
  },
  {
    slug: "mirror-lights",
    name: "Mirror & Vanity Lights",
    shortLabel: "Mirror Lights",
    subtitle: "Halo LED mirrors & moisture-rated brass sconces",
    description:
      "True-color CRI 90+ vanity luminaires and IP44 steam-resistant sconces engineered for bathrooms, dressing suites, and powder rooms.",
    image: "/images/mirror-vanity-light.jpg",
    itemCount: 2,
    featuredRoom: "Bath & Dressing",
    tags: ["IP44 Anti-Fog", "CRI 90+ Halos"],
  },
  {
    slug: "garden-lights",
    name: "Garden & Outdoor Lights",
    shortLabel: "Garden & Outdoor",
    subtitle: "IP65 bollards, path lights, spike & gate wall washers",
    description:
      "Coastal-grade weatherproof lighting sealed against Sri Lankan monsoons for driveways, boundary walls, lawns, and tropical gardens.",
    image: "/images/garden-bollard-light.jpg",
    itemCount: 3,
    featuredRoom: "Garden & Exterior",
    tags: ["IP65 Coastal", "Bollards & Walls"],
  },
];

export const LIGHTING_PRODUCTS: LightingProduct[] = [
  {
    id: "ft-chan-aurelia",
    name: "Aurelia Dual-Ring Crystal & Brass Chandelier",
    category: "chandeliers",
    brand: "EGLO",
    priceLkr: 145000,
    wattage: "54W Integrated LED",
    kelvin: "Tri-Tone CCT",
    ipRating: "IP20",
    finish: "Brushed Champagne Brass / Optical Crystal",
    dimensions: "Ø 80 cm + Ø 50 cm · Adjustable 1.8 m drop",
    warranty: "2-Year Showroom Warranty",
    image: "/images/chandelier-brass.jpg",
    badge: "Showroom Flagship",
    featured: true,
    inShowroom: true,
    description:
      "Sculptural floating rings with precision-faceted K9 crystal prisms. Switch effortlessly between warm amber dinner light and crisp daylight ambiance.",
    applications: ["Double-height living room", "Grand foyer", "Formal dining"],
  },
  {
    id: "ft-chan-stair-cascade",
    name: "Kandy Cascade 9-Globe Stairwell Chandelier",
    category: "chandeliers",
    brand: "EGLO",
    priceLkr: 118000,
    wattage: "45W (9 × 5W G9 LED)",
    kelvin: "3000K Warm White",
    ipRating: "IP20",
    finish: "Matte Onyx Canopy / Smoked Amber Glass",
    dimensions: "Ø 55 cm canopy · 2.4 m staggered drops",
    warranty: "2-Year Showroom Warranty",
    image:
      "https://cdn.21st.dev/assets/mirror/a5/a55502eb9cf6cac0bd52969eb61bb546a478e861f3568aad6875e4dad5c03f6e.webp",
    badge: "Custom Drop Ready",
    isCutout: true,
    inShowroom: true,
    description:
      "Staggered mouth-blown amber glass globes suspended from a single ceiling plate, ideal for open-plan staircases and double-height villas.",
    applications: ["Stairwell void", "Boutique lobby", "Two-storey living"],
  },
  {
    id: "ft-chan-linear-branch",
    name: "Sienna 8-Arm Architectural Brass Chandelier",
    category: "chandeliers",
    brand: "Opple Lighting",
    priceLkr: 78500,
    wattage: "40W",
    kelvin: "2700K Warm",
    ipRating: "IP20",
    finish: "Aged Brass / Frosted Opal Spheres",
    dimensions: "110 × 45 × 38 cm",
    warranty: "2-Year Warranty",
    image: "/images/chandelier-brass.jpg",
    inShowroom: true,
    description:
      "Clean geometric branching arms topped with diffused opal spheres, balancing bold mid-century proportions with warm coastal calm.",
    applications: ["Dining room", "Master lounge", "Study"],
  },
  {
    id: "ft-led-orange-pro",
    name: "Orange Lumina Deep-Recessed COB Downlight",
    category: "led-ceiling",
    brand: "Orange Electric",
    priceLkr: 4850,
    wattage: "12W High-CRI COB",
    kelvin: "Tri-Tone CCT",
    ipRating: "IP44",
    finish: "Matte White Trim / Black Anti-Glare Baffle",
    dimensions: "Cutout Ø 95 mm · Height 58 mm",
    warranty: "3-Year Orange Electric Warranty",
    image: "/images/led-ceiling-living.jpg",
    badge: "Best Seller",
    featured: true,
    inShowroom: true,
    description:
      "Deep-set honeycomb baffle prevents ceiling glare while built-in 2.5kV surge protection guards against Sri Lankan grid fluctuations.",
    applications: ["Living ceilings", "Bedrooms", "Corridors"],
  },
  {
    id: "ft-led-philips-cove",
    name: "Philips Architectural 24V Seamless Cove Strip (5m)",
    category: "led-ceiling",
    brand: "Philips Lighting",
    priceLkr: 14200,
    wattage: "14W / Meter",
    kelvin: "3000K Warm White",
    ipRating: "IP20",
    finish: "Dot-Free Silicone COB Diffuser",
    dimensions: "5m Roll · 10mm Profile Width",
    warranty: "2-Year Signify Warranty",
    image: "/images/led-ceiling-living.jpg",
    inShowroom: true,
    description:
      "Continuous dot-free linear glow engineered for gypsum ceiling trays, TV feature walls, and timber pelmets without visible LED dots.",
    applications: ["Tray ceilings", "TV feature wall", "Curtain pelmets"],
  },
  {
    id: "ft-led-kevilton-surface",
    name: "Kevilton Slim Edge Architectural Surface Panel",
    category: "led-ceiling",
    brand: "Kevilton",
    priceLkr: 6200,
    wattage: "18W",
    kelvin: "4000K Neutral",
    ipRating: "IP20",
    finish: "Anodized Matte Black / Satin White",
    dimensions: "Ø 220 × 28 mm",
    warranty: "2-Year Local Replacement",
    image: "/images/led-ceiling-living.jpg",
    inShowroom: true,
    description:
      "Ultra-slim slab ceiling luminaire for concrete soffits where recessed cutouts are not possible. Clean frameless edge glow.",
    applications: ["Concrete slab rooms", "Utility areas", "Home offices"],
  },
  {
    id: "ft-shade-rattan-bell",
    name: "Ceylon Handwoven Rattan Pendant Shade",
    category: "light-shades",
    brand: "EGLO",
    priceLkr: 21500,
    wattage: "E27 Holder (Up to 15W LED)",
    kelvin: "2700K Warm",
    ipRating: "IP20",
    finish: "Natural Cane Weave / Matte Black Cord",
    dimensions: "Ø 45 × 36 cm",
    warranty: "1-Year Craft Cover",
    image:
      "https://cdn.21st.dev/assets/mirror/39/394b02f1dff0096ebace53699c42c4d817dfffd5aff943d888454a83036ce1fb.webp",
    badge: "Coastal Favorite",
    isCutout: true,
    inShowroom: true,
    description:
      "Treated natural rattan pendant shade tailored for humid coastal climates in Dharga Town, Bentota, and Aluthgama villas.",
    applications: ["Dining corners", "Covered veranda", "Resort bedrooms"],
  },
  {
    id: "ft-shade-fluted-sconce",
    name: "Fluted Amber Glass & Brass Wall Sconce",
    category: "light-shades",
    brand: "Opple Lighting",
    priceLkr: 16800,
    wattage: "10W Dual-Beam LED",
    kelvin: "3000K Warm White",
    ipRating: "IP20",
    finish: "Brushed Brass / Ribbed Amber Shade",
    dimensions: "12 × 34 × 11 cm",
    warranty: "2-Year Warranty",
    image: "/images/wall-sconce-brass.jpg",
    featured: true,
    inShowroom: true,
    description:
      "Vertical ribbed glass shade casting soft architectural up-and-down light scallops across feature walls and bedside headboards.",
    applications: ["Bedside walls", "Hallways", "TV lounge accents"],
  },
  {
    id: "ft-shade-smoked-trio",
    name: "Smoked Opal & Copper Shade Collection",
    category: "light-shades",
    brand: "EGLO",
    priceLkr: 28900,
    wattage: "E27 Filament Included",
    kelvin: "2700K Warm",
    ipRating: "IP20",
    finish: "Smoked Glass / Spun Copper / Linen",
    dimensions: "Ø 32–38 cm · 1.5 m fabric cord",
    warranty: "2-Year Warranty",
    image:
      "https://cdn.21st.dev/assets/mirror/bf/bf643df2bd7d8eb4af9aeeffa53c5ff6dca49f702b88bde2a584697ca82aa862.webp",
    isCutout: true,
    inShowroom: true,
    description:
      "Mix-and-match designer pendant shades with fabric-braided cords and interchangeable warm brass ceiling canopies.",
    applications: ["Breakfast nook", "Bedroom drop", "Cafe counter"],
  },
  {
    id: "ft-kit-linear-brass",
    name: "Vesper Linear Kitchen Island Suspension Bar",
    category: "kitchen-lights",
    brand: "Opple Lighting",
    priceLkr: 44500,
    wattage: "36W CRI92 Linear LED",
    kelvin: "4000K Neutral",
    ipRating: "IP20",
    finish: "Brushed Brass & Matte Onyx Aluminium",
    dimensions: "120 × 6 × 8 cm · Adjustable cables",
    warranty: "2-Year Warranty",
    image: "/images/kitchen-island-light.jpg",
    badge: "Designer Pick",
    featured: true,
    inShowroom: true,
    description:
      "Precision micro-prismatic diffuser bathes marble and quartz kitchen islands in crisp, color-accurate light without harsh reflections.",
    applications: ["Kitchen island", "Pantry counter", "Long dining table"],
  },
  {
    id: "ft-kit-undercabinet",
    name: "OSRAM Touch-Sensor Under-Cabinet Task Bar",
    category: "kitchen-lights",
    brand: "OSRAM",
    priceLkr: 9600,
    wattage: "12W High-Output Linear",
    kelvin: "4000K Neutral",
    ipRating: "IP44",
    finish: "Anodized Champagne Silver Profile",
    dimensions: "90 × 2.8 × 1.2 cm",
    warranty: "2-Year OSRAM Warranty",
    image: "/images/kitchen-task-bar.jpg",
    inShowroom: true,
    description:
      "Hands-free wave sensor task light engineered for wet and dry kitchen counters, hiding cleanly beneath upper cabinetry.",
    applications: ["Upper pantry cabinets", "Sink prep counter", "Coffee bar"],
  },
  {
    id: "ft-mir-halo-arch",
    name: "Solstice Backlit LED Arch Vanity Mirror Light",
    category: "mirror-lights",
    brand: "Panasonic",
    priceLkr: 36500,
    wattage: "24W Anti-Fog + Halo LED",
    kelvin: "Tri-Tone CCT",
    ipRating: "IP44",
    finish: "5mm Copper-Free Mirror / Brass Rim",
    dimensions: "60 × 90 cm",
    warranty: "3-Year Panasonic Warranty",
    image: "/images/mirror-vanity-light.jpg",
    badge: "Touch + Anti-Fog",
    featured: true,
    inShowroom: true,
    description:
      "Shadowless perimeter halo mirror with built-in demister pad and stepless touch dimming from flattering 3000K morning glow to 6000K makeup light.",
    applications: ["Master bathroom", "Dressing table", "Powder room"],
  },
  {
    id: "ft-mir-brass-sconce",
    name: "Lumina Pair IP44 Brass Vanity Mirror Lights",
    category: "mirror-lights",
    brand: "Philips Lighting",
    priceLkr: 19400,
    wattage: "14W (Set of 2)",
    kelvin: "3000K Warm White",
    ipRating: "IP44",
    finish: "Moisture-Sealed Brushed Brass & Opal Glass",
    dimensions: "Ø 9 × 38 cm each",
    warranty: "2-Year Signify Warranty",
    image: "/images/mirror-vanity-light.jpg",
    inShowroom: true,
    description:
      "Cross-illuminating vanity tubes mounted left and right of a mirror to eliminate under-eye shadows in bathrooms and dressing suites.",
    applications: ["Vanity side-mounting", "Guest powder room", "Walk-in wardrobe"],
  },
  {
    id: "ft-gar-monsoon-bollard",
    name: "Monsoon-Shield Architectural Garden Bollard",
    category: "garden-lights",
    brand: "Panasonic",
    priceLkr: 18900,
    wattage: "12W COB Downward Louvre",
    kelvin: "3000K Warm White",
    ipRating: "IP65",
    finish: "Marine-Grade Powder Coated Matte Black",
    dimensions: "65 cm height × Ø 11 cm",
    warranty: "3-Year Coastal Weather Warranty",
    image: "/images/garden-bollard-light.jpg",
    badge: "IP65 Coastal Rated",
    featured: true,
    inShowroom: true,
    description:
      "Corrosion-resistant die-cast aluminium garden bollard with anti-glare downward louvres designed for coastal rain and salt air.",
    applications: ["Garden walkways", "Driveway borders", "Poolside lawn"],
  },
  {
    id: "ft-gar-wall-washer",
    name: "Orange Outdoor Up/Down Gate & Wall Pillar Light",
    category: "garden-lights",
    brand: "Orange Electric",
    priceLkr: 8400,
    wattage: "10W Dual COB",
    kelvin: "3000K Warm White",
    ipRating: "IP65",
    finish: "Graphite Matte Aluminium",
    dimensions: "18 × 8 × 7 cm",
    warranty: "3-Year Orange Electric Warranty",
    image: "/images/garden-bollard-light.jpg",
    inShowroom: true,
    description:
      "Crisp architectural twin-beam wall washer built for boundary pillars, main gates, veranda columns, and exterior facade stonework.",
    applications: ["Entrance gate pillars", "Boundary walls", "Porch columns"],
  },
  {
    id: "ft-gar-spike-spot",
    name: "OSRAM Landscape Palm & Foliage Spike Spot",
    category: "garden-lights",
    brand: "OSRAM",
    priceLkr: 7200,
    wattage: "9W Narrow Beam Spot",
    kelvin: "3000K Warm White",
    ipRating: "IP66",
    finish: "Dark Bronze Die-Cast Aluminium",
    dimensions: "Ø 7.5 cm head · Ground spike included",
    warranty: "2-Year OSRAM Warranty",
    image: "/images/garden-bollard-light.jpg",
    inShowroom: true,
    description:
      "Precision rotatable garden uplight to accentuate frangipani trees, tropical palms, and stone garden walls without light spill.",
    applications: ["Tropical trees", "Water features", "Courtyard shrubs"],
  },
];
