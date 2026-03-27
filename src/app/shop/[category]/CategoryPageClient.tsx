'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Category, Product } from '@/types';
import ProductGrid from '@/components/product/ProductGrid';

interface CategoryPageClientProps {
  category: Category;
  products: Product[];
}

export default function CategoryPageClient({ category, products }: CategoryPageClientProps) {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="relative h-[40vh] min-h-[300px] flex items-center">
        <Image
          src={category.image}
          alt={category.name}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        <div className="container-shop relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-white transition-colors">
              Shop
            </Link>
            <span>/</span>
            <span className="text-white">{category.name}</span>
          </nav>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl font-medium text-white mb-4"
          >
            {category.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-white/80 max-w-xl"
          >
            {category.description}
          </motion.p>
        </div>
      </div>

      {/* Products */}
      <div className="container-shop py-10 sm:py-16">
        {products.length > 0 ? (
          <ProductGrid products={products} showFilters={false} columns={4} />
        ) : (
          <div className="text-center py-16">
            <p className="text-[var(--color-text-muted)]">
              No products found in this category.
            </p>
            <Link
              href="/shop"
              className="inline-block mt-4 text-sm text-[var(--color-text-primary)] underline underline-offset-4"
            >
              Browse all products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
