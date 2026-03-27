'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import QuantitySelector from '@/components/ui/QuantitySelector';

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (items.length === 0) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="mx-auto text-[var(--color-border)] mb-6"
          >
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <h1 className="text-2xl font-medium text-[var(--color-text-primary)] mb-2">
            Your cart is empty
          </h1>
          <p className="text-[var(--color-text-muted)] mb-6">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link href="/shop" className="btn-primary inline-block">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <div className="container-shop py-10 sm:py-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-3xl font-medium text-[var(--color-text-primary)] mb-10"
        >
          Shopping Cart
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="border-b border-[var(--color-border)] pb-4 mb-6 hidden sm:grid grid-cols-12 gap-4 text-sm text-[var(--color-text-muted)]">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Price</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            <ul className="space-y-6">
              {items.map((item) => {
                const itemPrice = item.variant?.price ?? item.product.price;
                const itemTotal = itemPrice * item.quantity;

                return (
                  <motion.li
                    key={`${item.product.id}-${item.variant?.id || 'default'}`}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pb-6 border-b border-[var(--color-border)]"
                  >
                    {/* Product */}
                    <div className="sm:col-span-6 flex gap-4">
                      <Link
                        href={`/product/${item.product.slug}`}
                        className="relative w-24 h-28 flex-shrink-0 bg-[var(--color-background-subtle)]"
                      >
                        <Image
                          src={item.product.images[0].url}
                          alt={item.product.images[0].alt}
                          fill
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex flex-col justify-center">
                        <Link
                          href={`/product/${item.product.slug}`}
                          className="text-sm font-medium text-[var(--color-text-primary)] hover:text-[var(--color-text-secondary)] transition-colors"
                        >
                          {item.product.name}
                        </Link>
                        {item.variant && (
                          <p className="text-xs text-[var(--color-text-muted)] mt-1">
                            {item.variant.name}: {item.variant.value}
                          </p>
                        )}
                        <button
                          onClick={() => removeItem(item.product.id, item.variant?.id)}
                          className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-error)] transition-colors mt-2 text-left underline underline-offset-2"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="sm:col-span-2 flex justify-center">
                      <QuantitySelector
                        quantity={item.quantity}
                        onQuantityChange={(qty) =>
                          updateQuantity(item.product.id, qty, item.variant?.id)
                        }
                        size="sm"
                      />
                    </div>

                    {/* Price */}
                    <div className="sm:col-span-2 text-right">
                      <span className="text-sm text-[var(--color-text-secondary)]">
                        {formatPrice(itemPrice)}
                      </span>
                    </div>

                    {/* Total */}
                    <div className="sm:col-span-2 text-right">
                      <span className="text-sm font-medium text-[var(--color-text-primary)]">
                        {formatPrice(itemTotal)}
                      </span>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[var(--color-background-subtle)] p-6 sticky top-24">
              <h2 className="text-lg font-medium text-[var(--color-text-primary)] mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-text-secondary)]">Subtotal</span>
                  <span className="text-[var(--color-text-primary)]">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-text-secondary)]">Shipping</span>
                  <span className="text-[var(--color-text-primary)]">
                    {subtotal >= 150 ? 'Free' : formatPrice(15)}
                  </span>
                </div>
                {subtotal < 150 && (
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Add {formatPrice(150 - subtotal)} more for free shipping
                  </p>
                )}
              </div>

              <div className="border-t border-[var(--color-border)] pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="font-medium text-[var(--color-text-primary)]">Total</span>
                  <span className="font-medium text-[var(--color-text-primary)]">
                    {formatPrice(subtotal + (subtotal >= 150 ? 0 : 15))}
                  </span>
                </div>
              </div>

              <Link href="/checkout" className="block w-full btn-add-cart text-center">
                Proceed to Checkout
              </Link>

              <Link
                href="/shop"
                className="block w-full text-center mt-4 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
