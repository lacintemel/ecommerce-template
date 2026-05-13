'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Product } from '@/types';
import ProductGrid from '@/components/product/ProductGrid';

interface ShopPageClientProps {
  products: Product[];
}

export default function ShopPageClient({ products }: ShopPageClientProps) {
  const searchParams = useSearchParams();
  const filter = searchParams.get('filter');
  const searchQuery = searchParams.get('search');

  const filteredProducts = useMemo(() => {
    let result = products;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
      );
    }

    if (filter) {
      switch (filter) {
        case 'new':
          result = result.filter((p) => p.badge === 'new');
          break;
        case 'sale':
          result = result.filter((p) => p.badge === 'sale' || p.compareAtPrice);
          break;
        case 'bestseller':
          result = result.filter((p) => p.badge === 'bestseller');
          break;
      }
    }

    return result;
  }, [products, filter, searchQuery]);

  const pageTitle = useMemo(() => {
    if (searchQuery) {
      return `Search results for "${searchQuery}"`;
    }
    switch (filter) {
      case 'new':
        return 'New Arrivals';
      case 'sale':
        return 'Sale';
      case 'bestseller':
        return 'Best Sellers';
      default:
        return 'All Products';
    }
  }, [filter, searchQuery]);

  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-[var(--color-background-subtle)] border-b border-[var(--color-border)]">
        <div className="container-shop py-10 sm:py-16">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] mb-4">
            <Link href="/" className="hover:text-[var(--color-text-primary)] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[var(--color-text-primary)]">Shop</span>
          </nav>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-medium text-[var(--color-text-primary)]"
          >
            {pageTitle}
          </motion.h1>
        </div>
      </div>

      {/* Products */}
      <div className="container-shop py-10 sm:py-16">
        <ProductGrid products={filteredProducts} showFilters columns={4} />
      </div>
    </div>
  );
}
