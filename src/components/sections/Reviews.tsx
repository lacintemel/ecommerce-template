'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import StarRating from '@/components/ui/StarRating';

const reviews = [
  {
    id: '1',
    author: 'Sarah M.',
    location: 'New York, NY',
    rating: 5,
    title: 'Exceeded all expectations',
    content: 'The quality of the furniture is exceptional. The oak chair we purchased is even more beautiful in person. The craftsmanship is evident in every detail.',
    product: 'Minimalist Oak Chair',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    verified: true,
  },
  {
    id: '2',
    author: 'Michael R.',
    location: 'Los Angeles, CA',
    rating: 5,
    title: 'Perfect for our living room',
    content: 'We\'ve been searching for the perfect coffee table for months. This one is exactly what we needed - beautiful, functional, and built to last.',
    product: 'Walnut Coffee Table',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    verified: true,
  },
  {
    id: '3',
    author: 'Emily L.',
    location: 'Chicago, IL',
    rating: 5,
    title: 'Exceptional customer service',
    content: 'Not only is the linen duvet absolutely luxurious, but the customer service team was incredibly helpful when I had questions about sizing. Highly recommend!',
    product: 'Stonewashed Linen Duvet',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    verified: true,
  },
  {
    id: '4',
    author: 'David K.',
    location: 'Seattle, WA',
    rating: 5,
    title: 'Worth every penny',
    content: 'The ceramic lamp is a work of art. The warm glow it creates has transformed our bedroom into a peaceful retreat. The quality is outstanding.',
    product: 'Ceramic Table Lamp',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    verified: true,
  },
];

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="section-spacing">
      <div className="container-shop">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-medium text-[var(--color-text-primary)] mb-2">
            What Our Customers Say
          </h2>
          <p className="text-[var(--color-text-secondary)]">
            Real reviews from real customers
          </p>
        </motion.div>

        {/* Reviews Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="text-center px-4 sm:px-12"
            >
              <div className="flex justify-center mb-6">
                <StarRating rating={reviews[currentIndex].rating} size="lg" />
              </div>

              <blockquote className="text-xl sm:text-2xl text-[var(--color-text-primary)] leading-relaxed mb-6">
                "{reviews[currentIndex].content}"
              </blockquote>

              <div className="flex items-center justify-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={reviews[currentIndex].image}
                    alt={reviews[currentIndex].author}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-[var(--color-text-primary)]">
                    {reviews[currentIndex].author}
                    {reviews[currentIndex].verified && (
                      <span className="ml-2 text-[var(--color-success)]">✓ Verified</span>
                    )}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Purchased {reviews[currentIndex].product}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              onClick={prev}
              className="p-2 border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors"
              aria-label="Previous review"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentIndex
                      ? 'bg-[var(--color-accent)]'
                      : 'bg-[var(--color-border)]'
                  }`}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors"
              aria-label="Next review"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
