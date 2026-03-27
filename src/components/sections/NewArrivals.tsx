'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import ProductCard from '@/components/product/ProductCard';
import { getNewArrivals } from '@/data/products';

export default function NewArrivals() {
  const products = getNewArrivals(4);

  return (
    <section className="section-spacing bg-[var(--color-background-subtle)]">
      <div className="container-shop">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
        >
          <div>
            <span className="inline-block px-3 py-1 bg-[var(--color-accent)] text-[var(--color-background)] text-xs font-medium uppercase tracking-wide mb-3">
              Just In
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium text-[var(--color-text-primary)] mb-2">
              New Arrivals
            </h2>
            <p className="text-[var(--color-text-secondary)]">
              Fresh designs just added to our collection
            </p>
          </div>
          <Link
            href="/shop?filter=new"
            className="text-sm text-[var(--color-text-primary)] underline underline-offset-4 hover:text-[var(--color-text-secondary)] transition-colors"
          >
            Shop All New
          </Link>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
