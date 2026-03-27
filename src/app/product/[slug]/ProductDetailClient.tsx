'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import Badge from '@/components/ui/Badge';
import StarRating from '@/components/ui/StarRating';
import QuantitySelector from '@/components/ui/QuantitySelector';
import ProductCard from '@/components/product/ProductCard';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: product.currency,
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <div className="container-shop py-4 border-b border-[var(--color-border)]">
        <nav className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
          <Link href="/" className="hover:text-[var(--color-text-primary)] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[var(--color-text-primary)] transition-colors">
            Shop
          </Link>
          <span>/</span>
          <Link
            href={`/shop/${product.category}`}
            className="hover:text-[var(--color-text-primary)] transition-colors capitalize"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[var(--color-text-primary)]">{product.name}</span>
        </nav>
      </div>

      {/* Product Section */}
      <section className="container-shop py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative aspect-[3/4] bg-[var(--color-background-subtle)] overflow-hidden"
            >
              <Image
                src={product.images[selectedImage].url}
                alt={product.images[selectedImage].alt}
                fill
                priority
                className="object-cover"
              />
              {product.badge && (
                <div className="absolute top-4 left-4">
                  <Badge variant={product.badge} />
                </div>
              )}
            </motion.div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-20 h-24 flex-shrink-0 border-2 transition-colors ${
                      selectedImage === index
                        ? 'border-[var(--color-accent)]'
                        : 'border-transparent hover:border-[var(--color-border)]'
                    }`}
                  >
                    <Image
                      src={image.url}
                      alt={image.alt}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            {/* Brand */}
            {product.brand && (
              <p className="text-sm text-[var(--color-text-muted)] uppercase tracking-wide mb-2">
                {product.brand}
              </p>
            )}

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-[var(--color-text-primary)] mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            {product.reviewCount > 0 && (
              <div className="flex items-center gap-3 mb-4">
                <StarRating rating={product.rating} showValue reviewCount={product.reviewCount} />
              </div>
            )}

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              {product.compareAtPrice && (
                <span className="text-lg text-[var(--color-text-muted)] line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
              <span
                className={`text-2xl font-medium ${
                  product.compareAtPrice
                    ? 'text-[var(--color-error)]'
                    : 'text-[var(--color-text-primary)]'
                }`}
              >
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-[var(--color-error)]">
                  Save {formatPrice(product.compareAtPrice - product.price)}
                </span>
              )}
            </div>

            {/* Short Description */}
            <p className="text-[var(--color-text-secondary)] mb-6 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Stock Status */}
            <div className="flex items-center gap-2 mb-6">
              <div
                className={`w-2 h-2 rounded-full ${
                  product.inStock ? 'bg-[var(--color-success)]' : 'bg-[var(--color-error)]'
                }`}
              />
              <span className="text-sm text-[var(--color-text-secondary)]">
                {product.inStock
                  ? product.stockCount && product.stockCount < 10
                    ? `Only ${product.stockCount} left in stock`
                    : 'In Stock'
                  : 'Out of Stock'}
              </span>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                Quantity
              </label>
              <QuantitySelector
                quantity={quantity}
                onQuantityChange={setQuantity}
                max={product.stockCount || 99}
              />
            </div>

            {/* Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1 btn-add-cart disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add to Cart
              </button>
              <button className="flex-1 btn-buy-now">Buy Now</button>
            </div>

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div className="border-t border-[var(--color-border)] pt-6 mb-6">
                <h3 className="text-sm font-medium text-[var(--color-text-primary)] mb-3">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="flex-shrink-0 mt-0.5 text-[var(--color-success)]"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Specifications */}
            {product.specifications && Object.keys(product.specifications).length > 0 && (
              <div className="border-t border-[var(--color-border)] pt-6">
                <h3 className="text-sm font-medium text-[var(--color-text-primary)] mb-3">
                  Specifications
                </h3>
                <dl className="space-y-2">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-sm">
                      <dt className="text-[var(--color-text-muted)]">{key}</dt>
                      <dd className="text-[var(--color-text-secondary)]">{value}</dd>
                    </div>
                  ))}
                  {product.dimensions && (
                    <div className="flex justify-between text-sm">
                      <dt className="text-[var(--color-text-muted)]">Dimensions</dt>
                      <dd className="text-[var(--color-text-secondary)]">{product.dimensions}</dd>
                    </div>
                  )}
                </dl>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="bg-[var(--color-background-subtle)] py-16">
        <div className="container-shop">
          <h2 className="text-xl font-medium text-[var(--color-text-primary)] mb-6">
            Product Description
          </h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed max-w-3xl">
            {product.description}
          </p>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="container-shop py-16">
          <h2 className="text-xl font-medium text-[var(--color-text-primary)] mb-8">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
