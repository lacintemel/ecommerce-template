import { products } from '@/data/products';
import ShopPageClient from './ShopPageClient';

export const metadata = {
  title: 'Shop All Products | MINIMAL',
  description: 'Browse our full collection of furniture, lighting, textiles, and decor.',
};

export default function ShopPage() {
  return <ShopPageClient products={products} />;
}
