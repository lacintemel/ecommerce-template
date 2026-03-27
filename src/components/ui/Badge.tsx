'use client';

interface BadgeProps {
  variant: 'new' | 'sale' | 'bestseller' | 'limited';
  className?: string;
}

const variantStyles = {
  new: 'bg-[var(--color-accent)] text-[var(--color-background)]',
  sale: 'bg-[var(--color-error)] text-[var(--color-background)]',
  bestseller: 'bg-[var(--color-text-primary)] text-[var(--color-background)]',
  limited: 'bg-[var(--color-warning)] text-[var(--color-text-primary)]',
};

const variantLabels = {
  new: 'New',
  sale: 'Sale',
  bestseller: 'Best Seller',
  limited: 'Limited',
};

export default function Badge({ variant, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-[10px] font-medium tracking-wide uppercase ${variantStyles[variant]} ${className}`}
    >
      {variantLabels[variant]}
    </span>
  );
}
