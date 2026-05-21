'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import { getFeaturedProducts } from '@/data/products';

export default function FeaturedProducts() {
  const products = getFeaturedProducts(8);

  return (
    <section className="section-spacing relative bg-[var(--color-background)]">
      <div className="container-shop">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 border-b border-[var(--color-border)] pb-6"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text-primary)] mb-2">
              Featured Products
            </h2>
            <p className="text-[var(--color-text-secondary)] font-light">
              Our most loved pieces, meticulously curated for you
            </p>
          </div>
          <Link
            href="/shop"
            className="group flex items-center gap-2 text-sm font-medium tracking-wide uppercase text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors py-2"
          >
            View All Collection
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <ProductCard product={product} priority={index < 4} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
