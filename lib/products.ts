export type ProductCategory =
  | "Leather Suits"
  | "Textile Suits"
  | "Jackets"
  | "Gloves";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  image: string;
  material: string;
  protection: string;
  sizes: string[];
  colors: string[];
  moq: number;
  shortDescription: string;
  featured: boolean;
}

export const products: Product[] = [
  // Leather suits: photos 1, 2, 5
  {
    id: "apex-track-1",
    name: "Track One Leather Suit",
    category: "Leather Suits",
    image: "/images/product-1.jpg",
    material: "1.3mm full-grain cowhide",
    protection: "CE Level 2 shoulders, elbows, knees",
    sizes: ["46", "48", "50", "52", "54", "56"],
    colors: ["White/Black", "Black"],
    moq: 20,
    shortDescription:
      "One-piece racing suit with perforated panels, built for track days and serious sport riders.",
    featured: true,
  },
  {
    id: "apex-corsa-2",
    name: "Corsa Tricolor Leather Suit",
    category: "Leather Suits",
    image: "/images/product-2.jpg",
    material: "1.2mm cowhide with stretch panels",
    protection: "CE Level 1 shoulders, elbows, knees",
    sizes: ["46", "48", "50", "52", "54"],
    colors: ["White/Green/Red", "White/Black"],
    moq: 20,
    shortDescription:
      "Race-cut leather suit with a tricolor design, made for riders who like to stand out.",
    featured: false,
  },
  {
    id: "apex-hivis-5",
    name: "Hi-Vis Racing Suit",
    category: "Leather Suits",
    image: "/images/product-5.jpg",
    material: "1.2mm cowhide with hi-vis panels",
    protection: "CE Level 2 shoulders, elbows, knees",
    sizes: ["46", "48", "50", "52", "54", "56"],
    colors: ["Neon/Black", "Orange/Black"],
    moq: 20,
    shortDescription:
      "Bright racing suit that keeps you visible on track and on the road.",
    featured: true,
  },

  // Textile suits: photos 4, 6, 8
  {
    id: "apex-trail-4",
    name: "Trail Shield Two-Piece Textile Suit",
    category: "Textile Suits",
    image: "/images/product-4.jpg",
    material: "600D abrasion-resistant textile",
    protection: "CE Level 2 shoulders, elbows, knees",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black/Red", "Black"],
    moq: 25,
    shortDescription:
      "Matching jacket and trousers with reflective details and a removable waterproof liner.",
    featured: false,
  },
  {
    id: "apex-tourmaster-6",
    name: "Tour Master Textile Jacket",
    category: "Textile Suits",
    image: "/images/product-6.jpg",
    material: "Cordura 500D with mesh panels",
    protection: "CE Level 2 shoulders and elbows",
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Gray/Black", "Black"],
    moq: 25,
    shortDescription:
      "Ventilated touring jacket for hot climates and long distance days.",
    featured: false,
  },
  {
    id: "apex-adventure-8",
    name: "Adventure Textile Jacket",
    category: "Textile Suits",
    image: "/images/product-8.jpg",
    material: "600D textile with waterproof membrane",
    protection: "CE Level 2 shoulders and elbows",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Sand/Olive", "Black"],
    moq: 30,
    shortDescription:
      "Rugged three-season adventure jacket with vents and a waterproof membrane.",
    featured: false,
  },

  // Jackets: photos 3, 7, 9
  {
    id: "apex-volt-3",
    name: "Volt Sport Jacket",
    category: "Jackets",
    image: "/images/product-3.jpg",
    material: "1.1mm cowhide with hi-vis accent panels",
    protection: "CE Level 2 shoulders and elbows",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black/Neon", "Black/Orange"],
    moq: 30,
    shortDescription:
      "Slim sport jacket with bold accent stripes and proper armor pockets.",
    featured: false,
  },
  {
    id: "apex-classic-7",
    name: "Classic Black Rider Jacket",
    category: "Jackets",
    image: "/images/product-7.jpg",
    material: "1.1mm cowhide",
    protection: "CE Level 1 shoulders and elbows",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black"],
    moq: 30,
    shortDescription:
      "Clean, everyday riding jacket that works on the bike and off it.",
    featured: false,
  },
  {
    id: "apex-heritage-9",
    name: "Heritage Brown Leather Jacket",
    category: "Jackets",
    image: "/images/product-9.jpg",
    material: "1.2mm vintage-finish cowhide",
    protection: "CE Level 1 shoulders and elbows",
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Brown", "Black"],
    moq: 30,
    shortDescription:
      "Classic vintage leather jacket with modern armor tucked inside.",
    featured: true,
  },

  // Gloves: photos 10, 11, 12
  {
    id: "apex-grip-10",
    name: "Grip Racing Gloves",
    category: "Gloves",
    image: "/images/product-10.jpg",
    material: "Kangaroo leather palm, cowhide back",
    protection: "Knuckle and palm sliders, CE Level 1",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black/White/Red", "Black"],
    moq: 50,
    shortDescription:
      "Racing glove with hard knuckle armor and palm sliders for maximum grip and protection.",
    featured: false,
  },
  {
    id: "apex-carbon-11",
    name: "Carbon Gauntlet Racing Gloves",
    category: "Gloves",
    image: "/images/product-11.jpg",
    material: "Cowhide with carbon knuckle guard",
    protection: "Carbon knuckles, wrist closure, CE Level 1",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White/Black", "Black"],
    moq: 50,
    shortDescription:
      "Long-cuff track glove with a carbon knuckle guard and secure wrist strap.",
    featured: false,
  },
  {
    id: "apex-crimson-12",
    name: "Crimson Sport Gloves",
    category: "Gloves",
    image: "/images/product-12.jpg",
    material: "Goat leather with reinforced palm",
    protection: "CE Level 1 knuckles, palm padding",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Red/Black", "Black"],
    moq: 50,
    shortDescription:
      "Lightweight sport glove with padded knuckles and a precise fit.",
    featured: false,
  },
];

export const categories: ProductCategory[] = [
  "Leather Suits",
  "Textile Suits",
  "Jackets",
  "Gloves",
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export const featuredProducts = products.filter((p) => p.featured);