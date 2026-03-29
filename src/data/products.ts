import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    slug: 'minimalist-oak-chair',
    name: 'Minimalist Oak Chair',
    brand: 'Studio Collection',
    category: 'furniture',
    subcategory: 'chairs',
    price: 449,
    compareAtPrice: 549,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&h=1000&fit=crop', alt: 'Oak chair front view', isDefault: true },
      { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=1000&fit=crop', alt: 'Oak chair side view' },
      { url: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&h=1000&fit=crop', alt: 'Oak chair detail' },
    ],
    description: 'Crafted from sustainably sourced white oak, this chair embodies the perfect balance of form and function. Each piece is hand-finished with natural oils that bring out the beautiful grain patterns unique to every chair.',
    shortDescription: 'Timeless design meets sustainable craftsmanship',
    features: [
      'Sustainably sourced white oak',
      'Hand-finished with natural oils',
      'Ergonomic seat curve',
      'Stackable design',
    ],
    specifications: {
      'Material': 'White Oak',
      'Finish': 'Natural Oil',
      'Seat Height': '18"',
      'Weight Capacity': '300 lbs',
    },
    dimensions: '22"W x 21"D x 32"H',
    weight: '15 lbs',
    inStock: true,
    stockCount: 24,
    badge: 'bestseller',
    tags: ['oak', 'minimal', 'sustainable', 'dining'],
    rating: 4.8,
    reviewCount: 127,
  },
  {
    id: '2',
    slug: 'ceramic-table-lamp',
    name: 'Ceramic Table Lamp',
    brand: 'Lumina',
    category: 'lighting',
    subcategory: 'table-lamps',
    price: 189,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&h=1000&fit=crop', alt: 'Ceramic lamp front', isDefault: true },
      { url: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&h=1000&fit=crop', alt: 'Ceramic lamp lit' },
    ],
    description: 'A modern interpretation of traditional pottery, this ceramic table lamp features a hand-thrown base with a subtle textured finish. The warm glow creates an inviting ambiance in any room.',
    shortDescription: 'Hand-thrown ceramic with warm ambient glow',
    features: [
      'Hand-thrown ceramic base',
      'Linen drum shade included',
      'Dimmable with compatible bulb',
      'UL listed',
    ],
    specifications: {
      'Material': 'Ceramic, Linen',
      'Bulb Type': 'E26 (not included)',
      'Max Wattage': '60W',
      'Cord Length': '6 ft',
    },
    dimensions: '12" diameter x 22"H',
    weight: '8 lbs',
    inStock: true,
    stockCount: 45,
    badge: 'new',
    tags: ['ceramic', 'ambient', 'handmade', 'bedroom'],
    rating: 4.6,
    reviewCount: 89,
  },
  {
    id: '3',
    slug: 'wool-throw-blanket',
    name: 'Merino Wool Throw',
    brand: 'Nordic Home',
    category: 'textiles',
    subcategory: 'throws',
    price: 249,
    compareAtPrice: 299,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=1000&fit=crop', alt: 'Wool throw draped', isDefault: true },
      { url: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&h=1000&fit=crop', alt: 'Wool throw detail' },
    ],
    description: 'Luxuriously soft merino wool throw, woven in Portugal using traditional techniques. The perfect weight for year-round comfort, this throw adds warmth and texture to any living space.',
    shortDescription: 'Premium merino wool, woven in Portugal',
    features: [
      '100% Merino wool',
      'Traditional Portuguese weaving',
      'Naturally temperature regulating',
      'Hand-finished fringe',
    ],
    specifications: {
      'Material': '100% Merino Wool',
      'Origin': 'Portugal',
      'Care': 'Dry clean recommended',
    },
    dimensions: '50" x 70"',
    weight: '2.5 lbs',
    inStock: true,
    stockCount: 32,
    badge: 'sale',
    tags: ['wool', 'cozy', 'luxury', 'living-room'],
    rating: 4.9,
    reviewCount: 203,
  },
  {
    id: '4',
    slug: 'brass-pendant-light',
    name: 'Brass Pendant Light',
    brand: 'Lumina',
    category: 'lighting',
    subcategory: 'pendants',
    price: 329,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&h=1000&fit=crop', alt: 'Brass pendant hanging', isDefault: true },
      { url: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800&h=1000&fit=crop', alt: 'Brass pendant detail' },
    ],
    description: 'A statement piece that combines industrial charm with refined elegance. The solid brass construction develops a beautiful patina over time, making each light truly unique.',
    shortDescription: 'Solid brass with natural aging patina',
    features: [
      'Solid brass construction',
      'Develops natural patina',
      'Adjustable cord length',
      'Compatible with dimmer switches',
    ],
    specifications: {
      'Material': 'Solid Brass',
      'Bulb Type': 'E26 (not included)',
      'Max Wattage': '100W',
      'Cord Length': 'Adjustable up to 8 ft',
    },
    dimensions: '14" diameter x 12"H',
    weight: '6 lbs',
    inStock: true,
    stockCount: 18,
    tags: ['brass', 'industrial', 'statement', 'dining'],
    rating: 4.7,
    reviewCount: 56,
  },
  {
    id: '5',
    slug: 'linen-duvet-cover',
    name: 'Stonewashed Linen Duvet',
    brand: 'Nordic Home',
    category: 'textiles',
    subcategory: 'bedding',
    price: 289,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&h=1000&fit=crop', alt: 'Linen duvet on bed', isDefault: true },
      { url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=1000&fit=crop', alt: 'Linen duvet close up' },
    ],
    description: 'Pure European flax linen, pre-washed for exceptional softness from day one. The relaxed, lived-in look brings effortless style to your bedroom while the natural fibers keep you comfortable year-round.',
    shortDescription: 'Pre-washed European flax linen',
    features: [
      '100% European flax linen',
      'Stonewashed for softness',
      'OEKO-TEX certified',
      'Hidden button closure',
    ],
    specifications: {
      'Material': '100% European Flax Linen',
      'Certification': 'OEKO-TEX Standard 100',
      'Care': 'Machine wash cold',
    },
    dimensions: 'Queen: 90" x 90"',
    weight: '3 lbs',
    inStock: true,
    stockCount: 67,
    badge: 'bestseller',
    tags: ['linen', 'bedroom', 'natural', 'sustainable'],
    rating: 4.9,
    reviewCount: 312,
  },
  {
    id: '6',
    slug: 'walnut-coffee-table',
    name: 'Walnut Coffee Table',
    brand: 'Studio Collection',
    category: 'furniture',
    subcategory: 'tables',
    price: 899,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&h=1000&fit=crop', alt: 'Walnut coffee table', isDefault: true },
      { url: 'https://images.unsplash.com/photo-1549187774-b4e9b0445b4a?w=800&h=1000&fit=crop', alt: 'Walnut coffee table detail' },
    ],
    description: "A sculptural centerpiece crafted from solid American black walnut. The organic form showcases the wood's natural beauty while the hand-rubbed oil finish protects and enhances the grain.",
    shortDescription: 'Solid American black walnut with organic form',
    features: [
      'Solid American black walnut',
      'Hand-rubbed oil finish',
      'Each piece unique',
      'Sustainable forestry sourced',
    ],
    specifications: {
      'Material': 'American Black Walnut',
      'Finish': 'Hand-rubbed oil',
      'Weight Capacity': '150 lbs',
    },
    dimensions: '48"L x 24"W x 16"H',
    weight: '45 lbs',
    inStock: true,
    stockCount: 8,
    badge: 'limited',
    tags: ['walnut', 'statement', 'artisan', 'living-room'],
    rating: 5.0,
    reviewCount: 28,
  },
  {
    id: '7',
    slug: 'hand-blown-vase',
    name: 'Hand-Blown Glass Vase',
    brand: 'Artisan Glass',
    category: 'decor',
    subcategory: 'vases',
    price: 145,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=800&h=1000&fit=crop', alt: 'Glass vase', isDefault: true },
      { url: 'https://images.unsplash.com/photo-1612196808214-b7e99e63d18d?w=800&h=1000&fit=crop', alt: 'Glass vase with flowers' },
    ],
    description: 'Each vase is individually hand-blown by skilled artisans, creating subtle variations that make every piece one-of-a-kind. The smoky grey glass adds depth and sophistication to any arrangement.',
    shortDescription: 'Individually hand-blown with unique variations',
    features: [
      'Hand-blown glass',
      'Each piece unique',
      'Smoky grey finish',
      'Watertight',
    ],
    specifications: {
      'Material': 'Hand-blown glass',
      'Care': 'Hand wash only',
    },
    dimensions: '6" diameter x 12"H',
    weight: '2 lbs',
    inStock: true,
    stockCount: 41,
    badge: 'new',
    tags: ['glass', 'artisan', 'handmade', 'decor'],
    rating: 4.8,
    reviewCount: 67,
  },
  {
    id: '8',
    slug: 'modular-sofa-section',
    name: 'Modular Sofa Section',
    brand: 'Studio Collection',
    category: 'furniture',
    subcategory: 'sofas',
    price: 1299,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=1000&fit=crop', alt: 'Modular sofa', isDefault: true },
      { url: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&h=1000&fit=crop', alt: 'Modular sofa configuration' },
    ],
    description: 'Design your perfect seating arrangement with our modular sofa system. Each section connects seamlessly, allowing endless configurations. Premium down-blend cushions ensure lasting comfort.',
    shortDescription: 'Infinitely configurable modular seating',
    features: [
      'Modular design system',
      'Down-blend cushions',
      'Removable covers',
      'FSC certified frame',
    ],
    specifications: {
      'Frame': 'Kiln-dried hardwood, FSC certified',
      'Cushion': 'Down-blend with foam core',
      'Fabric': 'Performance linen blend',
      'Seat Height': '18"',
    },
    dimensions: '36"W x 40"D x 32"H per section',
    weight: '85 lbs',
    inStock: true,
    stockCount: 12,
    tags: ['modular', 'sofa', 'living-room', 'customizable'],
    rating: 4.7,
    reviewCount: 94,
  },
  {
    id: '9',
    slug: 'marble-bookends',
    name: 'Carrara Marble Bookends',
    brand: 'Stone & Co',
    category: 'decor',
    subcategory: 'accessories',
    price: 119,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&h=1000&fit=crop', alt: 'Marble bookends', isDefault: true },
    ],
    description: 'Carved from genuine Italian Carrara marble, these bookends bring sculptural elegance to your bookshelf. Each set features unique veining patterns, celebrating the natural beauty of stone.',
    shortDescription: 'Genuine Italian Carrara marble',
    features: [
      'Genuine Carrara marble',
      'Unique veining',
      'Felt-lined base',
      'Set of 2',
    ],
    specifications: {
      'Material': 'Italian Carrara Marble',
      'Origin': 'Italy',
    },
    dimensions: '4"W x 4"D x 6"H each',
    weight: '8 lbs (set)',
    inStock: true,
    stockCount: 29,
    tags: ['marble', 'bookends', 'italian', 'office'],
    rating: 4.6,
    reviewCount: 43,
  },
  {
    id: '10',
    slug: 'cashmere-throw-pillow',
    name: 'Cashmere Throw Pillow',
    brand: 'Nordic Home',
    category: 'textiles',
    subcategory: 'pillows',
    price: 169,
    compareAtPrice: 199,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&h=1000&fit=crop', alt: 'Cashmere pillow', isDefault: true },
      { url: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&h=1000&fit=crop', alt: 'Cashmere pillow on sofa' },
    ],
    description: 'Indulgent cashmere knit pillow cover with feather-down insert. The chunky cable knit pattern adds textural interest while the premium cashmere provides unmatched softness.',
    shortDescription: 'Chunky cable knit in pure cashmere',
    features: [
      '100% Grade A cashmere',
      'Chunky cable knit',
      'Feather-down insert included',
      'Hidden zipper closure',
    ],
    specifications: {
      'Cover': '100% Cashmere',
      'Insert': 'Feather-down blend',
      'Care': 'Dry clean cover',
    },
    dimensions: '20" x 20"',
    weight: '1.5 lbs',
    inStock: true,
    stockCount: 54,
    badge: 'sale',
    tags: ['cashmere', 'pillow', 'luxury', 'living-room'],
    rating: 4.8,
    reviewCount: 78,
  },
  {
    id: '11',
    slug: 'concrete-planter',
    name: 'Architectural Concrete Planter',
    brand: 'Urban Garden',
    category: 'decor',
    subcategory: 'planters',
    price: 89,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800&h=1000&fit=crop', alt: 'Concrete planter', isDefault: true },
    ],
    description: 'Minimalist concrete planter with clean geometric lines. Hand-cast and finished with a water-resistant seal, making it suitable for both indoor and outdoor use.',
    shortDescription: 'Hand-cast concrete with geometric form',
    features: [
      'Hand-cast concrete',
      'Water-resistant seal',
      'Drainage hole included',
      'Indoor/outdoor use',
    ],
    specifications: {
      'Material': 'Fiber-reinforced concrete',
      'Finish': 'Natural matte',
    },
    dimensions: '8" diameter x 8"H',
    weight: '12 lbs',
    inStock: true,
    stockCount: 76,
    tags: ['concrete', 'planter', 'minimal', 'outdoor'],
    rating: 4.5,
    reviewCount: 112,
  },
  {
    id: '12',
    slug: 'danish-armchair',
    name: 'Danish Modern Armchair',
    brand: 'Studio Collection',
    category: 'furniture',
    subcategory: 'chairs',
    price: 1199,
    currency: 'USD',
    images: [
      { url: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=800&h=1000&fit=crop', alt: 'Danish armchair', isDefault: true },
      { url: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&h=1000&fit=crop', alt: 'Danish armchair detail' },
    ],
    description: 'A faithful tribute to mid-century Danish design. The sculptural teak frame supports cushions upholstered in premium wool fabric, creating a perfect balance of comfort and style.',
    shortDescription: 'Mid-century inspired teak frame',
    features: [
      'Solid teak frame',
      'Premium wool upholstery',
      'High-resilience foam cushions',
      'Handcrafted joinery',
    ],
    specifications: {
      'Frame': 'Solid Teak',
      'Upholstery': 'Premium wool blend',
      'Cushion': 'High-resilience foam',
      'Seat Height': '17"',
    },
    dimensions: '28"W x 32"D x 30"H',
    weight: '35 lbs',
    inStock: true,
    stockCount: 6,
    badge: 'new',
    tags: ['danish', 'mid-century', 'teak', 'living-room'],
    rating: 4.9,
    reviewCount: 31,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(limit: number = 8): Product[] {
  return products.filter((p) => p.badge).slice(0, limit);
}

export function getBestSellers(limit: number = 8): Product[] {
  return products
    .filter((p) => p.badge === 'bestseller' || p.reviewCount > 100)
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, limit);
}

export function getNewArrivals(limit: number = 8): Product[] {
  return products.filter((p) => p.badge === 'new').slice(0, limit);
}

export function getSaleProducts(limit: number = 8): Product[] {
  return products.filter((p) => p.badge === 'sale' || p.compareAtPrice).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit: number = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}

export function getAllProductSlugs(): string[] {
  return products.map((p) => p.slug);
}

export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowercaseQuery) ||
      p.description.toLowerCase().includes(lowercaseQuery) ||
      p.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery))
  );
}
