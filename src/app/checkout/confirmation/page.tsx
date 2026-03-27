'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ConfirmationPage() {
  const orderNumber = `ORD-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

  return (
    <div className="pt-20 min-h-screen flex items-center justify-center bg-[var(--color-background)]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-lg mx-auto px-4 py-16"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
          className="w-20 h-20 bg-[var(--color-success)] rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
          >
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </motion.div>

        <h1 className="text-3xl font-medium text-[var(--color-text-primary)] mb-4">
          Thank You for Your Order!
        </h1>

        <p className="text-[var(--color-text-secondary)] mb-2">
          Your order has been confirmed and will be shipped soon.
        </p>

        <p className="text-sm text-[var(--color-text-muted)] mb-8">
          Order number: <span className="font-medium text-[var(--color-text-primary)]">{orderNumber}</span>
        </p>

        <div className="bg-[var(--color-background-subtle)] p-6 mb-8 text-left">
          <h2 className="text-sm font-medium text-[var(--color-text-primary)] mb-4">
            What's Next?
          </h2>
          <ul className="space-y-3 text-sm text-[var(--color-text-secondary)]">
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 bg-[var(--color-accent)] text-white flex items-center justify-center flex-shrink-0 text-xs">
                1
              </span>
              <span>You'll receive an email confirmation shortly at your registered email address.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 bg-[var(--color-accent)] text-white flex items-center justify-center flex-shrink-0 text-xs">
                2
              </span>
              <span>We'll send you tracking information once your order ships.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 bg-[var(--color-accent)] text-white flex items-center justify-center flex-shrink-0 text-xs">
                3
              </span>
              <span>Estimated delivery is 5-7 business days.</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/shop" className="btn-primary">
            Continue Shopping
          </Link>
          <Link href="/" className="btn-secondary">
            Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
