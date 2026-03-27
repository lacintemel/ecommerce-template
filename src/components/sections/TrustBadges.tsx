'use client';

import { motion } from 'framer-motion';

const badges = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    ),
    title: 'Free Shipping',
    description: 'On orders over $150',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path d="M9 22V12h6v10" />
      </svg>
    ),
    title: '30-Day Returns',
    description: 'Hassle-free returns',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Secure Checkout',
    description: '256-bit SSL encryption',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" />
      </svg>
    ),
    title: 'Expert Support',
    description: '7 days a week',
  },
];

export default function TrustBadges() {
  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-background-subtle)]">
      <div className="container-shop">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`flex items-center gap-4 py-6 px-4 ${
                index < badges.length - 1 ? 'lg:border-r border-b lg:border-b-0 border-[var(--color-border)]' : ''
              } ${index % 2 === 0 ? 'border-r lg:border-r' : 'border-r-0 lg:border-r'} border-[var(--color-border)]`}
            >
              <div className="flex-shrink-0 text-[var(--color-text-secondary)]">
                {badge.icon}
              </div>
              <div>
                <h3 className="text-sm font-medium text-[var(--color-text-primary)]">
                  {badge.title}
                </h3>
                <p className="text-xs text-[var(--color-text-muted)]">
                  {badge.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
