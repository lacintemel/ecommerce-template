export interface ProductImage {
  url: string;
  alt: string;
  isDefault?: boolean;
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
  price?: number;
  inStock: boolean;
  sku: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  verified: boolean;
  helpful: number;
  images?: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand?: string;
  category: string;
  subcategory?: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  images: ProductImage[];
  description: string;
  shortDescription: string;
  features: string[];
  specifications?: Record<string, string>;
  materials?: string[];
  dimensions?: string;
  weight?: string;
  variants?: ProductVariant[];
  options?: {
    name: string;
    values: string[];
  }[];
  inStock: boolean;
  stockCount?: number;
  badge?: 'new' | 'sale' | 'bestseller' | 'limited';
  tags: string[];
  metaTitle?: string;
  metaDescription?: string;
  rating: number;
  reviewCount: number;
  reviews?: ProductReview[];
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
  featured?: boolean;
  subcategories?: Category[];
}

export interface CartItem {
  product: Product;
  variant?: ProductVariant;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  apartment?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  shipping: ShippingAddress;
  subtotal: number;
  shipping_cost: number;
  tax: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
}
