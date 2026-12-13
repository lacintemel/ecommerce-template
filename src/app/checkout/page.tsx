'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [error, setError] = useState("");

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const shipping = subtotal >= 150 ? 0 : 15;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (isSubmitting || !items.length) return;
    setIsSubmitting(true);
    setError("");
    try {
      const id = crypto.randomUUID();
      const lines = items.map(({ product, variant, quantity }) => ({
        name: variant ? `${product.name} (${variant.value})` : product.name,
        quantity, amount: (variant?.price ?? product.price) * quantity,
      }));
      localStorage.setItem(`demo-receipt:${id}`, JSON.stringify({ lines, subtotal, shipping, tax, total }));
      clearCart();
      router.push(`/checkout/confirmation?id=${id}`);
    } catch {
      setError("The demo receipt could not be saved. Please enable browser storage and retry.");
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <h1 className="text-2xl font-medium text-[var(--color-text-primary)] mb-2">
            Your cart is empty
          </h1>
          <p className="text-[var(--color-text-muted)] mb-6">
            Add some items to your cart before checking out.
          </p>
          <Link href="/shop" className="btn-primary inline-block">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-[var(--color-background)]">
      <div className="container-shop py-10">
        {/* Progress */}
        <div className="flex items-center justify-center gap-4 mb-10 text-sm">
          <Link href="/cart" className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]">
            Cart
          </Link>
          <span className="text-[var(--color-text-muted)]">→</span>
          <span className="text-[var(--color-text-primary)] font-medium">Checkout</span>
          <span className="text-[var(--color-text-muted)]">→</span>
          <span className="text-[var(--color-text-muted)]">Confirmation</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <h1 className="text-2xl font-medium">Demo checkout</h1>
              <p>Create a sample receipt on this device. No payment is taken or shipment arranged.</p>
              {error && <p role="alert">{error}</p>}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-add-cart disabled:opacity-50"
              >
                {isSubmitting ? 'Processing...' : `Save demo receipt • ${formatPrice(total)}`}
              </button>
            </form>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:pl-10 lg:border-l border-[var(--color-border)]"
          >
            <h2 className="text-lg font-medium text-[var(--color-text-primary)] mb-6">
              Order Summary
            </h2>

            {/* Items */}
            <ul className="space-y-4 mb-6">
              {items.map((item) => (
                <li
                  key={`${item.product.id}-${item.variant?.id || 'default'}`}
                  className="flex gap-4"
                >
                  <div className="relative w-16 h-20 flex-shrink-0 bg-[var(--color-background-subtle)]">
                    <Image
                      src={item.product.images[0].url}
                      alt={item.product.images[0].alt}
                      fill
                      className="object-cover"
                    />
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-[var(--color-text-muted)] text-white text-xs flex items-center justify-center rounded-full">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[var(--color-text-primary)]">
                      {item.product.name}
                    </p>
                    {item.variant && (
                      <p className="text-xs text-[var(--color-text-muted)]">
                        {item.variant.name}: {item.variant.value}
                      </p>
                    )}
                  </div>
                  <p className="text-sm text-[var(--color-text-primary)]">
                    {formatPrice((item.variant?.price ?? item.product.price) * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            {/* Totals */}
            <div className="border-t border-[var(--color-border)] pt-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-[var(--color-text-secondary)]">Subtotal</span>
                <span className="text-[var(--color-text-primary)]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--color-text-secondary)]">Shipping</span>
                <span className="text-[var(--color-text-primary)]">
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--color-text-secondary)]">Estimated tax</span>
                <span className="text-[var(--color-text-primary)]">{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between text-lg font-medium pt-3 border-t border-[var(--color-border)]">
                <span className="text-[var(--color-text-primary)]">Total</span>
                <span className="text-[var(--color-text-primary)]">{formatPrice(total)}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
