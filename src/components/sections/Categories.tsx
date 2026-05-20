'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { getFeaturedCategories } from '@/data/categories';
import { ArrowUpRight } from 'lucide-react';

export default function Categories() {
  const categories = getFeaturedCategories();

  return (
    <section className="section-spacing bg-[var(--color-background-subtle)] relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-accent)] opacity-[0.15] blur-[120px] rounded-full pointer-events-none" />

      <div className="container-shop relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text-primary)] mb-4">
            Curated Collections
          </h2>
          <p className="text-[var(--color-text-secondary)] font-light max-w-xl mx-auto">
            Explore our meticulously selected categories designed to elevate your lifestyle and space.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1, type: "spring", stiffness: 50 }}
            >
              <Link
                href={`/shop/${category.slug}`}
                className="group block relative aspect-[4/5] overflow-hidden bg-[var(--color-background-muted)] rounded-lg shadow-xl"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                
                {/* Fancy Gradient Underlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                
                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-xl sm:text-2xl font-semibold text-white">
                        {category.name}
                      </h3>
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 delay-100">
                        <ArrowUpRight className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <p className="text-sm text-white/70 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                      Explore {category.productCount} products
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
