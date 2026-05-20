'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ShoppingBag } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import Badge from '@/components/ui/Badge';
import StarRating from '@/components/ui/StarRating';
import QuickViewModal from './QuickViewModal';

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const { addItem } = useCart();

  const defaultImage = product.images.find((img) => img.isDefault) || product.images[0];
  const secondaryImage = product.images[1];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: product.currency,
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/product/${product.slug}`} className="block">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-background-subtle)]">
          {/* Primary Image */}
          <Image
            src={defaultImage.url}
            alt={defaultImage.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={`object-cover transition-all duration-700 ease-out ${
              isHovered && secondaryImage ? 'opacity-0' : 'opacity-100'
            } ${imageLoaded ? 'scale-100' : 'scale-105'}`}
            priority={priority}
            onLoad={() => setImageLoaded(true)}
          />

          {/* Secondary Image (hover) */}
          {secondaryImage && (
            <Image
              src={secondaryImage.url}
              alt={secondaryImage.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className={`object-cover transition-all duration-700 ease-out ${
                isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          )}

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3 left-3 z-10">
              <Badge variant={product.badge} />
            </div>
          )}

          {/* Quick Actions overlay */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-4 left-4 right-4 z-10 flex gap-2"
          >
            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-black/80 backdrop-blur-md text-white text-sm font-medium transition-colors hover:bg-[var(--color-accent)] rounded-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              Add
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsQuickViewOpen(true);
              }}
              className="w-12 flex items-center justify-center py-3 bg-white/80 backdrop-blur-md text-black text-sm font-medium transition-colors hover:bg-white rounded-sm"
              aria-label="Quick View"
            >
              <Eye className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Wishlist Button */}
          <button
            className="absolute top-3 right-3 z-10 p-2 bg-[var(--color-background)] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-[var(--color-background-subtle)]"
            aria-label="Add to wishlist"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        {/* Product Info */}
        <div className="mt-4 space-y-2">
          {/* Brand */}
          {product.brand && (
            <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide">
              {product.brand}
            </p>
          )}

          {/* Title */}
          <h3 className="text-sm font-medium text-[var(--color-text-primary)] line-clamp-2 group-hover:text-[var(--color-text-secondary)] transition-colors duration-300">
            {product.name}
          </h3>

          {/* Rating */}
          {product.reviewCount > 0 && (
            <StarRating
              rating={product.rating}
              size="sm"
              reviewCount={product.reviewCount}
            />
          )}

          {/* Price */}
          <div className="flex items-center gap-2">
            {product.compareAtPrice && (
              <span className="text-sm text-[var(--color-text-muted)] line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
            <span
              className={`text-sm font-medium ${
                product.compareAtPrice
                  ? 'text-[var(--color-error)]'
                  : 'text-[var(--color-text-primary)]'
              }`}
            >
              {formatPrice(product.price)}
            </span>
          </div>
        </div>
      </Link>
      
      {/* Quick View Modal */}
      <AnimatePresence>
        {isQuickViewOpen && (
          <QuickViewModal 
            product={product} 
            isOpen={isQuickViewOpen} 
            onClose={() => setIsQuickViewOpen(false)} 
          />
        )}
      </AnimatePresence>
    </motion.article>
  );
}
