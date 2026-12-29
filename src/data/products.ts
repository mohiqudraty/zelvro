export type ProductCategory = "Audio" | "Keyboards" | "Desk Gear" | "Wearables";

export interface ProductVariant {
  name: string;
  hex: string;
}

export interface ProductReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  tagline: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  badge?: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured?: boolean;
  images: string[];
  variants: ProductVariant[];
  description: string;
  specs: { label: string; value: string }[];
  reviews: ProductReview[];
}

export const CATEGORIES: ProductCategory[] = [
  "Audio",
  "Keyboards",
  "Desk Gear",
  "Wearables",
];

export const PRODUCTS: Product[] = [
  {
    id: "zv-01",
    slug: "zelvro-h1-studio-monitor",
    sku: "ZV-AUD-01",
    name: "Zelvro H1 Reference",
    tagline: "Closed-back planar studio headphones with CNC aluminum yokes.",
    category: "Audio",
    price: 349,
    originalPrice: 399,
    badge: "Flagship",
    rating: 4.9,
    reviewCount: 142,
    inStock: true,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=1200&q=85",
    ],
    variants: [
      { name: "Matte Graphite", hex: "#262626" },
      { name: "Warm Stone", hex: "#D6D3CD" },
      { name: "Signal Amber", hex: "#D97706" },
    ],
    description:
      "Engineered for long mixing sessions and distraction-free focus. The H1 Reference pairs custom 45mm planar drivers with breathable lambskin ear cushions and a 48-hour battery over lossless USB-C or Bluetooth 5.4.",
    specs: [
      { label: "Driver", value: "45mm Custom Planar Magnetic" },
      { label: "Frequency", value: "10 Hz – 40,000 Hz" },
      { label: "Battery Life", value: "48 hrs (ANC On) / 64 hrs (Off)" },
      { label: "Connectivity", value: "USB-C Lossless, 3.5mm, BT 5.4" },
      { label: "Weight", value: "286 g" },
    ],
    reviews: [
      {
        id: "r1",
        author: "Tariq Rahman",
        role: "Sound Designer",
        rating: 5,
        date: "2 weeks ago",
        comment:
          "Clamping force is spot on for 6-hour editing blocks, and the neutral midrange makes vocal balancing effortless.",
      },
      {
        id: "r2",
        author: "Nadia Karim",
        role: "Product Designer",
        rating: 5,
        date: "1 month ago",
        comment:
          "Finally headphones without cheap glossy plastic. The aluminum hinges feel built to last a decade.",
      },
    ],
  },
  {
    id: "zv-02",
    slug: "zelvro-k75-tactile-board",
    sku: "ZV-KBD-75",
    name: "Zelvro K75 Mechanical",
    tagline: "Gasket-mounted 75% aluminum keyboard with rotary volume encoder.",
    category: "Keyboards",
    price: 219,
    badge: "Best Seller",
    rating: 4.8,
    reviewCount: 98,
    inStock: true,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=1200&q=85",
    ],
    variants: [
      { name: "Anodized Silver", hex: "#D4D4D8" },
      { name: "Obsidian Black", hex: "#18181B" },
      { name: "Chalk White", hex: "#F5F5F4" },
    ],
    description:
      "Machined from a single block of 6063 aluminum, the K75 delivers a deep, muted acoustic profile right out of the box. Hot-swappable PCB with full QMK/VIA support lets you remap every layer effortlessly.",
    specs: [
      { label: "Layout", value: "75% Compact (82 Keys + Knob)" },
      { label: "Mount Style", value: "Poron Gasket Mount" },
      { label: "Switches", value: "Zelvro Linear 45g (Hot-Swap)" },
      { label: "Firmware", value: "QMK / VIA Open Source" },
      { label: "Case Material", value: "Bead-Blasted 6063 Aluminum" },
    ],
    reviews: [
      {
        id: "r3",
        author: "Farhan Ahmed",
        role: "Senior Frontend Engineer",
        rating: 5,
        date: "3 weeks ago",
        comment:
          "Zero metallic ping, rock-solid stabilizers, and the VIA keymap worked immediately on macOS and Windows.",
      },
      {
        id: "r4",
        author: "Sadia Islam",
        role: "Technical Writer",
        rating: 5,
        date: "1 month ago",
        comment:
          "Typing on this all day feels noticeably softer on my fingers compared to tray-mount boards.",
      },
    ],
  },
  {
    id: "zv-03",
    slug: "zelvro-s2-bookshelf-monitor",
    sku: "ZV-AUD-02",
    name: "Zelvro S2 Active Pair",
    tagline: "Compact near-field desktop monitors with Kevlar woofers.",
    category: "Audio",
    price: 429,
    badge: "New",
    rating: 4.9,
    reviewCount: 64,
    inStock: true,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1200&q=85",
    ],
    variants: [
      { name: "Matte Charcoal", hex: "#27272A" },
      { name: "Walnut Veneer", hex: "#78350F" },
    ],
    description:
      "Designed to sit cleanly beside a 27-inch display without crowding your desk. Class-D bi-amplification drives 80W of clean, uncolored room-filling sound with dedicated room-boundary EQ switches.",
    specs: [
      { label: "Output Power", value: "80W RMS (40W per channel)" },
      { label: "Woofer", value: "3.5-inch Woven Kevlar" },
      { label: "Tweeter", value: "1-inch Silk Dome" },
      { label: "Inputs", value: "USB-C DAC, Balanced TRS, RCA" },
      { label: "Dimensions", value: "185 × 126 × 162 mm" },
    ],
    reviews: [
      {
        id: "r5",
        author: "Imran Hossain",
        role: "Video Editor",
        rating: 5,
        date: "1 week ago",
        comment:
          "Surprisingly punchy low-end for their footprint. One USB-C cable straight to my laptop keeps my desk tidy.",
      },
    ],
  },
  {
    id: "zv-04",
    slug: "zelvro-m1-ergo-mouse",
    sku: "ZV-DSK-01",
    name: "Zelvro M1 Precision Mouse",
    tagline: "Ultra-light 54g wireless mouse with magnetic charging dock.",
    category: "Desk Gear",
    price: 119,
    rating: 4.7,
    reviewCount: 83,
    inStock: true,
    featured: true,
    images: [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    ],
    variants: [
      { name: "Matte Slate", hex: "#3F3F46" },
      { name: "Alabaster", hex: "#EAE8E3" },
    ],
    description:
      "A sculpted, symmetrical silhouette built for CAD, design, and fast cursor work. Features optical switches rated for 90M clicks, PTFE glides, and 4KHz wireless polling with zero noticeable latency.",
    specs: [
      { label: "Sensor", value: "PAW3395 Optical (26,000 DPI)" },
      { label: "Weight", value: "54 g" },
      { label: "Battery", value: "Up to 90 Hours" },
      { label: "Polling Rate", value: "1000Hz / 4000Hz Wireless" },
      { label: "Charging", value: "USB-C & Magnetic Dock" },
    ],
    reviews: [
      {
        id: "r6",
        author: "Rafiul Hasan",
        role: "UI/UX Lead",
        rating: 5,
        date: "3 weeks ago",
        comment:
          "Glides effortlessly on a wool desk mat and switches between my MacBook and desktop with one bottom toggle.",
      },
    ],
  },
  {
    id: "zv-05",
    slug: "zelvro-chrono-field-watch",
    sku: "ZV-WRB-01",
    name: "Zelvro Chrono 01",
    tagline: "Sapphire-crystal minimalist timepiece with titanium case.",
    category: "Wearables",
    price: 279,
    originalPrice: 310,
    badge: "Limited",
    rating: 4.9,
    reviewCount: 51,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85",
    ],
    variants: [
      { name: "Brushed Titanium", hex: "#A1A1AA" },
      { name: "Stealth PVD", hex: "#1C1917" },
    ],
    description:
      "Inspired by mid-century instrument dials, Chrono 01 strips away every unnecessary ornament. Grade 2 titanium keeps the 40mm case feather-light while anti-reflective sapphire glass resists daily scratches.",
    specs: [
      { label: "Case", value: "40mm Grade 2 Titanium" },
      { label: "Crystal", value: "Flat Sapphire w/ AR Coating" },
      { label: "Movement", value: "Swiss Ronda Quartz" },
      { label: "Water Resistance", value: "10 ATM / 100m" },
      { label: "Strap", value: "20mm Quick-Release FKM" },
    ],
    reviews: [
      {
        id: "r7",
        author: "Mahmudul Karim",
        role: "Architect",
        rating: 5,
        date: "1 month ago",
        comment:
          "Cleanest dial I have owned. You barely feel it on the wrist while typing.",
      },
    ],
  },
  {
    id: "zv-06",
    slug: "zelvro-e2-wireless-earbuds",
    sku: "ZV-AUD-03",
    name: "Zelvro E2 Acoustic Buds",
    tagline: "Adaptive ANC in-ear monitors with machined aluminum charging case.",
    category: "Audio",
    price: 179,
    rating: 4.6,
    reviewCount: 112,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=85",
    ],
    variants: [
      { name: "Graphite", hex: "#27272A" },
      { name: "Ceramic White", hex: "#F4F4F5" },
    ],
    description:
      "Pocket-sized studio tuning for commutes and deep work. Dual balanced-armature and dynamic drivers deliver crisp highs and controlled sub-bass with multipoint pairing across two devices.",
    specs: [
      { label: "Drivers", value: "10mm Dynamic + Balanced Armature" },
      { label: "ANC Depth", value: "Up to -46 dB Hybrid" },
      { label: "Playtime", value: "8 hrs buds / 32 hrs with case" },
      { label: "Water Rating", value: "IPX5 Sweat Resistant" },
      { label: "Charging", value: "USB-C & Qi Wireless" },
    ],
    reviews: [
      {
        id: "r8",
        author: "Anika Chowdhury",
        role: "Product Manager",
        rating: 5,
        date: "2 weeks ago",
        comment:
          "Call clarity in cafes is surprisingly good, and the aluminum case feels substantial in hand.",
      },
    ],
  },
  {
    id: "zv-07",
    slug: "zelvro-k65-low-profile",
    sku: "ZV-KBD-65",
    name: "Zelvro K65 Low-Profile",
    tagline: "14mm slim wireless mechanical keyboard for mobile workstations.",
    category: "Keyboards",
    price: 169,
    rating: 4.8,
    reviewCount: 74,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=85",
    ],
    variants: [
      { name: "Space Grey", hex: "#52525B" },
      { name: "Silver Mist", hex: "#E4E4E7" },
    ],
    description:
      "Built to slip into a 14-inch laptop sleeve without sacrificing tactile mechanical feedback. Connects to up to 3 Bluetooth devices plus 2.4GHz low-latency dongle.",
    specs: [
      { label: "Profile Height", value: "14.2 mm Front Height" },
      { label: "Switches", value: "Low-Profile Tactile Brown" },
      { label: "Battery", value: "3000 mAh (Up to 3 weeks)" },
      { label: "Keycaps", value: "Double-Shot PBT" },
      { label: "Weight", value: "510 g" },
    ],
    reviews: [
      {
        id: "r9",
        author: "Zayed Mahmud",
        role: "Software Consultant",
        rating: 5,
        date: "5 days ago",
        comment:
          "Travels with me everywhere. Best low-profile typing feel I have tried.",
      },
    ],
  },
  {
    id: "zv-08",
    slug: "zelvro-d1-aluminum-dock",
    sku: "ZV-DSK-02",
    name: "Zelvro D1 Workstation Stand",
    tagline: "CNC-milled vertical laptop dock and modular desk organizer.",
    category: "Desk Gear",
    price: 145,
    rating: 4.9,
    reviewCount: 47,
    inStock: true,
    images: [
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",
    ],
    variants: [
      { name: "Bead-Blasted Silver", hex: "#D4D4D8" },
      { name: "Anodized Black", hex: "#18181B" },
    ],
    description:
      "Reclaim desk depth with a weighted aluminum workstation stand lined with natural wool felt. Integrated rear cable channel keeps Thunderbolt and power cords completely out of sight.",
    specs: [
      { label: "Material", value: "Solid Aluminum + Merino Felt" },
      { label: "Compatibility", value: "Laptops 12–22mm thick" },
      { label: "Base", value: "Weighted Non-Slip Silicone" },
      { label: "Dimensions", value: "180 × 98 × 64 mm" },
      { label: "Weight", value: "740 g" },
    ],
    reviews: [
      {
        id: "r10",
        author: "Shafiqul Islam",
        role: "Full Stack Developer",
        rating: 5,
        date: "2 weeks ago",
        comment:
          "Heavy enough that you can lift your laptop out with one hand without the stand moving.",
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
