'use client';

import { motion } from 'framer-motion';
import { Truck, RefreshCcw, ShieldCheck, Headset } from 'lucide-react';

const badges = [
  {
    icon: <Truck className="w-6 h-6" />,
    title: 'Free Shipping',
    description: 'On orders over $150',
  },
  {
    icon: <RefreshCcw className="w-6 h-6" />,
    title: '30-Day Returns',
    description: 'Hassle-free returns',
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: 'Secure Checkout',
    description: '256-bit SSL encryption',
  },
  {
    icon: <Headset className="w-6 h-6" />,
    title: 'Expert Support',
    description: '7 days a week',
  },
];

export default function TrustBadges() {
  return (
    <section className="relative border-y border-[var(--color-border)] bg-[var(--color-background-subtle)] py-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-background-subtle)] via-transparent to-[var(--color-background-subtle)] z-10 pointer-events-none" />
      <div className="flex w-fit animate-marquee hover:[animation-play-state:paused]">
        {/* We double the badges to create a seamless infinite loop */}
        {[...badges, ...badges, ...badges].map((badge, index) => (
          <div
            key={`${badge.title}-${index}`}
            className="flex items-center justify-center gap-4 px-12 group cursor-default"
          >
            <div className="flex-shrink-0 text-[var(--color-text-secondary)] transform group-hover:scale-110 group-hover:text-[var(--color-accent)] transition-all duration-300">
              {badge.icon}
            </div>
            <div className="min-w-[120px]">
              <h3 className="text-sm font-medium text-[var(--color-text-primary)]">
                {badge.title}
              </h3>
              <p className="text-xs text-[var(--color-text-muted)] group-hover:text-[var(--color-text-secondary)] transition-colors duration-300">
                {badge.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
