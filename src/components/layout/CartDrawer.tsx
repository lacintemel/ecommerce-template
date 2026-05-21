'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import QuantitySelector from '@/components/ui/QuantitySelector';

export default function CartDrawer() {
  const { isOpen, items, toggleCart, removeItem, updateQuantity, subtotal, itemCount } = useCart();

  // Prevent body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-[var(--color-text-primary)]/30 backdrop-blur-sm z-[60]"
            onClick={() => toggleCart(false)}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[var(--color-background)] shadow-2xl z-[70] flex flex-col border-l border-[var(--color-border)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-6 border-b border-[var(--color-border)] bg-[var(--color-background-subtle)]/50 backdrop-blur-md">
              <h2 className="text-xl font-semibold text-[var(--color-text-primary)] flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[var(--color-accent)]" />
                Your Cart <span className="text-[var(--color-text-muted)] text-sm font-normal bg-[var(--color-background)] py-1 px-2 rounded-full border border-[var(--color-border)] ml-2">{itemCount} items</span>
              </h2>
              <button
                onClick={() => toggleCart(false)}
                className="p-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-all hover:rotate-90 duration-300"
                aria-label="Close cart"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full text-center"
                >
                  <div className="w-24 h-24 bg-[var(--color-background-subtle)] rounded-full flex items-center justify-center mb-6">
                    <ShoppingBag className="w-10 h-10 text-[var(--color-text-muted)]" />
                  </div>
                  <h3 className="text-xl font-medium text-[var(--color-text-primary)] mb-2">Your cart is empty</h3>
                  <p className="text-[var(--color-text-muted)] mb-8 max-w-[200px]">Looks like you haven't added anything yet.</p>
                  <button
                    onClick={() => toggleCart(false)}
                    className="group flex items-center gap-2 px-6 py-3 bg-[var(--color-text-primary)] text-[var(--color-background)] rounded-sm font-medium hover:bg-[var(--color-accent)] transition-all duration-300"
                  >
                    Start Shopping
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              ) : (
                <ul className="space-y-6">
                  {items.map((item, index) => (
                    <motion.li
                      key={`${item.product.id}-${item.variant?.id || 'default'}`}
                      layout
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4, delay: index * 0.05, ease: "easeOut" }}
                      className="flex gap-4 p-4 rounded-xl bg-[var(--color-background-subtle)]/30 hover:bg-[var(--color-background-subtle)] transition-colors border border-transparent hover:border-[var(--color-border)]"
                    >
                      {/* Product Image */}
                      <Link
                        href={`/product/${item.product.slug}`}
                        onClick={() => toggleCart(false)}
                        className="relative w-24 h-28 flex-shrink-0 bg-[var(--color-background-subtle)] overflow-hidden rounded-md group"
                      >
                        <Image
                          src={item.product.images[0].url}
                          alt={item.product.images[0].alt}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </Link>

                      {/* Product Details */}
                      <div className="flex-1 flex flex-col">
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={() => toggleCart(false)}
                          className="text-sm font-medium text-[var(--color-text-primary)] hover:text-[var(--color-text-secondary)] transition-colors line-clamp-2"
                        >
                          {item.product.name}
                        </Link>
                        {item.variant && (
                          <p className="text-xs text-[var(--color-text-muted)] mt-1">
                            {item.variant.name}: {item.variant.value}
                          </p>
                        )}
                        <p className="text-sm text-[var(--color-text-primary)] mt-1">
                          {formatPrice(item.variant?.price ?? item.product.price)}
                        </p>

                        <div className="flex items-center justify-between mt-auto pt-2">
                          <QuantitySelector
                            quantity={item.quantity}
                            onQuantityChange={(qty) =>
                              updateQuantity(item.product.id, qty, item.variant?.id)
                            }
                            size="sm"
                          />
                          <button
                            onClick={() => removeItem(item.product.id, item.variant?.id)}
                            className="text-xs flex items-center gap-1 text-[var(--color-text-muted)] hover:text-[var(--color-error)] transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[var(--color-border)] bg-[var(--color-background-subtle)] px-6 py-6 space-y-5">
                {/* Subtotal */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[var(--color-text-secondary)]">Subtotal</span>
                  <span className="text-xl font-semibold text-[var(--color-text-primary)]">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Shipping and taxes calculated at checkout
                </p>

                {/* Checkout Button */}
                <Link
                  href="/checkout"
                  onClick={() => toggleCart(false)}
                  className="group flex items-center justify-center gap-2 w-full py-4 text-[var(--color-background)] bg-white text-sm font-semibold tracking-wide uppercase hover:bg-neutral-200 transition-colors rounded-sm"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                {/* Continue Shopping */}
                <button
                  onClick={() => toggleCart(false)}
                  className="w-full py-2 text-sm font-medium text-[var(--color-text-muted)] hover:text-white transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
