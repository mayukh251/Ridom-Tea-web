export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  vibe: string;
  tastingNotes: string[];
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  themeColor: string;
  badgeColor: string;
};

export const teaProducts: Product[] = [
  {
    id: "midnight-oolong",
    name: "Midnight Oolong",
    category: "Dark loose leaf",
    description:
      "Roasted, moody, and main-character calm. This is your after-hours reset in a cup.",
    vibe: "Late-night focus",
    tastingNotes: ["Toasted orchid", "Cacao", "Soft smoke"],
    price: 38,
    rating: 4.9,
    reviewCount: 142,
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=85",
    themeColor: "#27272a",
    badgeColor: "#d4d4d8",
  },
  {
    id: "ceremonial-matcha",
    name: "Cloud Matcha",
    category: "Ceremonial matcha",
    description:
      "Clean green energy with zero chaos. Whisk it, sip it, become unreachable.",
    vibe: "Soft power mode",
    tastingNotes: ["Creamy umami", "Fresh greens", "White chocolate"],
    price: 46,
    rating: 4.9,
    reviewCount: 188,
    image:
      "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=900&q=85",
    themeColor: "#047857",
    badgeColor: "#bbf7d0",
  },
  {
    id: "amber-herbal",
    name: "Amber Glow",
    category: "Herbal infusion",
    description:
      "A golden, caffeine-free wind-down for your skincare routine, playlist, and peace.",
    vibe: "Evening exhale",
    tastingNotes: ["Chamomile", "Citrus peel", "Wild honey"],
    price: 30,
    rating: 4.8,
    reviewCount: 116,
    image:
      "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=85",
    themeColor: "#ea580c",
    badgeColor: "#fed7aa",
  },
  {
    id: "pearl-pack",
    name: "Pearl Breakfast",
    category: "Minimal black tea",
    description:
      "A polished breakfast blend with sleek packaging energy and a crisp, balanced finish.",
    vibe: "Clean desk ritual",
    tastingNotes: ["Malt", "Stone fruit", "Silky tannin"],
    price: 34,
    rating: 4.7,
    reviewCount: 91,
    image:
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=85",
    themeColor: "#f9a8d4",
    badgeColor: "#fce7f3",
  },
  {
    id: "jasmine-haze",
    name: "Jasmine Haze",
    category: "Scented green tea",
    description:
      "Floral but not precious. Airy jasmine layered over green tea for a bright little aura.",
    vibe: "Fresh-room energy",
    tastingNotes: ["Jasmine", "Melon", "Rainy leaf"],
    price: 36,
    rating: 4.8,
    reviewCount: 104,
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=85",
    themeColor: "#65a30d",
    badgeColor: "#d9f99d",
  },
  {
    id: "rose-earl-grey",
    name: "Rose Earl Grey",
    category: "Citrus black tea",
    description:
      "Classic bergamot, soft rose, and enough edge to make your 3 PM comeback feel styled.",
    vibe: "Desk-to-dinner",
    tastingNotes: ["Bergamot", "Rose petal", "Cocoa"],
    price: 32,
    rating: 4.7,
    reviewCount: 87,
    image:
      "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=85",
    themeColor: "#be123c",
    badgeColor: "#ffe4e6",
  },
  {
    id: "mint-signal",
    name: "Mint Signal",
    category: "Green mint blend",
    description:
      "Cool, bright, and fully awake. The tea version of clearing every tab in your brain.",
    vibe: "Mental refresh",
    tastingNotes: ["Peppermint", "Lemon verbena", "Fresh cut leaf"],
    price: 28,
    rating: 4.8,
    reviewCount: 129,
    image:
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=85",
    themeColor: "#0d9488",
    badgeColor: "#99f6e4",
  },
  {
    id: "chai-afterglow",
    name: "Chai Afterglow",
    category: "Spiced black tea",
    description:
      "Warm spice, creamy depth, and cozy confidence. Add milk and romanticize everything.",
    vibe: "Cozy flex",
    tastingNotes: ["Cardamom", "Ginger", "Brown sugar"],
    price: 33,
    rating: 4.9,
    reviewCount: 153,
    image:
      "https://images.unsplash.com/photo-1576092762791-dd9e2220abd1?auto=format&fit=crop&w=900&q=85",
    themeColor: "#c2410c",
    badgeColor: "#ffedd5",
  },
];

export const featuredProducts = teaProducts.slice(0, 3);
export const catalogProducts = teaProducts;
