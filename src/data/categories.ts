import { Category } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    slug: 'furniture',
    name: 'Furniture',
    description: 'Thoughtfully designed pieces for modern living',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=800&fit=crop',
    productCount: 24,
    featured: true,
    subcategories: [
      {
        id: '1-1',
        slug: 'chairs',
        name: 'Chairs',
        description: 'Seating for every room',
        image: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&h=800&fit=crop',
        productCount: 8,
      },
      {
        id: '1-2',
        slug: 'tables',
        name: 'Tables',
        description: 'Dining, coffee, and side tables',
        image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=600&h=800&fit=crop',
        productCount: 6,
      },
      {
        id: '1-3',
        slug: 'sofas',
        name: 'Sofas',
        description: 'Comfort meets design',
        image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&h=800&fit=crop',
        productCount: 5,
      },
      {
        id: '1-4',
        slug: 'storage',
        name: 'Storage',
        description: 'Shelving and organization',
        image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&h=800&fit=crop',
        productCount: 5,
      },
    ],
  },
  {
    id: '2',
    slug: 'lighting',
    name: 'Lighting',
    description: 'Illuminate your space with intention',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=800&fit=crop',
    productCount: 18,
    featured: true,
    subcategories: [
      {
        id: '2-1',
        slug: 'table-lamps',
        name: 'Table Lamps',
        description: 'Ambient and task lighting',
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=800&fit=crop',
        productCount: 7,
      },
      {
        id: '2-2',
        slug: 'pendants',
        name: 'Pendants',
        description: 'Statement overhead lighting',
        image: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600&h=800&fit=crop',
        productCount: 6,
      },
      {
        id: '2-3',
        slug: 'floor-lamps',
        name: 'Floor Lamps',
        description: 'Standing light solutions',
        image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&h=800&fit=crop',
        productCount: 5,
      },
    ],
  },
  {
    id: '3',
    slug: 'textiles',
    name: 'Textiles',
    description: 'Natural fabrics, timeless comfort',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&h=800&fit=crop',
    productCount: 32,
    featured: true,
    subcategories: [
      {
        id: '3-1',
        slug: 'bedding',
        name: 'Bedding',
        description: 'Sheets, duvets, and pillowcases',
        image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=800&fit=crop',
        productCount: 12,
      },
      {
        id: '3-2',
        slug: 'throws',
        name: 'Throws',
        description: 'Blankets and throws',
        image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&h=800&fit=crop',
        productCount: 8,
      },
      {
        id: '3-3',
        slug: 'pillows',
        name: 'Pillows',
        description: 'Decorative and accent pillows',
        image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600&h=800&fit=crop',
        productCount: 12,
      },
    ],
  },
  {
    id: '4',
    slug: 'decor',
    name: 'Decor',
    description: 'Finishing touches that tell your story',
    image: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=600&h=800&fit=crop',
    productCount: 45,
    featured: true,
    subcategories: [
      {
        id: '4-1',
        slug: 'vases',
        name: 'Vases',
        description: 'Sculptural vessels',
        image: 'https://images.unsplash.com/photo-1612196808214-b7e99e63d18d?w=600&h=800&fit=crop',
        productCount: 10,
      },
      {
        id: '4-2',
        slug: 'planters',
        name: 'Planters',
        description: 'Indoor and outdoor planters',
        image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&h=800&fit=crop',
        productCount: 8,
      },
      {
        id: '4-3',
        slug: 'accessories',
        name: 'Accessories',
        description: 'Bookends, trays, and objects',
        image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&h=800&fit=crop',
        productCount: 15,
      },
      {
        id: '4-4',
        slug: 'artwork',
        name: 'Artwork',
        description: 'Prints and wall art',
        image: 'https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=600&h=800&fit=crop',
        productCount: 12,
      },
    ],
  },
  {
    id: '5',
    slug: 'outdoor',
    name: 'Outdoor',
    description: 'Extend your living space outside',
    image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=600&h=800&fit=crop',
    productCount: 16,
    featured: false,
    subcategories: [
      {
        id: '5-1',
        slug: 'outdoor-furniture',
        name: 'Furniture',
        description: 'Weather-resistant seating',
        image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=600&h=800&fit=crop',
        productCount: 8,
      },
      {
        id: '5-2',
        slug: 'outdoor-planters',
        name: 'Planters',
        description: 'Garden and patio planters',
        image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&h=800&fit=crop',
        productCount: 8,
      },
    ],
  },
  {
    id: '6',
    slug: 'kitchen',
    name: 'Kitchen',
    description: 'Functional beauty for culinary spaces',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=800&fit=crop',
    productCount: 22,
    featured: false,
    subcategories: [
      {
        id: '6-1',
        slug: 'tableware',
        name: 'Tableware',
        description: 'Plates, bowls, and servingware',
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=800&fit=crop',
        productCount: 14,
      },
      {
        id: '6-2',
        slug: 'cookware',
        name: 'Cookware',
        description: 'Pots, pans, and tools',
        image: 'https://images.unsplash.com/photo-1584990347449-a2d4c2e5c292?w=600&h=800&fit=crop',
        productCount: 8,
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getFeaturedCategories(): Category[] {
  return categories.filter((c) => c.featured);
}

export function getAllCategorySlugs(): string[] {
  return categories.map((c) => c.slug);
}

export function getSubcategoriesByCategory(categorySlug: string): Category[] | undefined {
  const category = getCategoryBySlug(categorySlug);
  return category?.subcategories;
}
