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

  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
  });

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    clearCart();
    router.push('/checkout/confirmation');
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
              {/* Contact */}
              <div>
                <h2 className="text-lg font-medium text-[var(--color-text-primary)] mb-4">Contact</h2>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email address"
                  required
                  className="input"
                />
              </div>

              {/* Shipping */}
              <div>
                <h2 className="text-lg font-medium text-[var(--color-text-primary)] mb-4">
                  Shipping Address
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="First name"
                    required
                    className="input"
                  />
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Last name"
                    required
                    className="input"
                  />
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Address"
                    required
                    className="input col-span-2"
                  />
                  <input
                    type="text"
                    name="apartment"
                    value={formData.apartment}
                    onChange={handleInputChange}
                    placeholder="Apartment, suite, etc. (optional)"
                    className="input col-span-2"
                  />
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="City"
                    required
                    className="input"
                  />
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    placeholder="State"
                    required
                    className="input"
                  />
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    placeholder="ZIP code"
                    required
                    className="input"
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone"
                    required
                    className="input"
                  />
                </div>
              </div>

              {/* Payment Placeholder */}
              <div>
                <h2 className="text-lg font-medium text-[var(--color-text-primary)] mb-4">Payment</h2>
                <div className="border border-[var(--color-border)] p-6 text-center">
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Payment integration would go here (Stripe, etc.)
                  </p>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-add-cart disabled:opacity-50"
              >
                {isSubmitting ? 'Processing...' : `Complete Order • ${formatPrice(total)}`}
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
