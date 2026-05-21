import Link from 'next/link';

const footerLinks = {
    shop: [
        { href: '/shop', label: 'All Products' },
        { href: '/shop?filter=new', label: 'New Arrivals' },
        { href: '/shop?filter=bestseller', label: 'Best Sellers' },
        { href: '/shop?filter=sale', label: 'Sale' },
    ],
    company: [
        { href: '#', label: 'About Us' },
        { href: '#', label: 'Our Story' },
        { href: '#', label: 'Sustainability' },
        { href: '#', label: 'Careers' },
    ],
    support: [
        { href: '#', label: 'Contact Us' },
        { href: '#', label: 'Shipping & Returns' },
        { href: '#', label: 'FAQ' },
        { href: '#', label: 'Size Guide' },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-black text-white relative overflow-hidden">
            {/* Subtle glow effect */}
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-50" />
            <div className="absolute -bottom-[50%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[var(--color-accent)] opacity-[0.03] blur-[150px] rounded-full pointer-events-none" />
            
            {/* Main Footer */}
            <div className="container-shop py-16 sm:py-20 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16">
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="group inline-flex text-2xl font-bold tracking-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-white to-[var(--color-text-secondary)] uppercase hover:to-[var(--color-accent)] transition-all duration-500">
                            PREMIUM
                        </Link>
                        <p className="mt-6 text-[13px] text-[var(--color-text-secondary)] leading-relaxed max-w-xs font-light">
                            Thoughtfully designed products for modern living. Quality craftsmanship, timeless design, unparalleled aesthetics.
                        </p>
                        {/* Social Icons */}
                        <div className="flex items-center gap-4 mt-6">
                            <a href="#" className="text-[var(--color-text-secondary)] hover:text-white hover:scale-110 transition-all" aria-label="Instagram">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                                </svg>
                            </a>
                            <a href="#" className="text-[var(--color-text-secondary)] hover:text-white hover:scale-110 transition-all" aria-label="Twitter">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </a>
                            <a href="#" className="text-[var(--color-text-secondary)] hover:text-white hover:scale-110 transition-all" aria-label="Pinterest">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.087-.791-.167-2.005.035-2.868.182-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.425 1.808-2.425.853 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.806 1.481 1.806 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.134-4.515 4.34 0 .859.331 1.781.745 2.282a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.222-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.527-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-text-muted)] mb-4">
                            Shop
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.shop.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-[var(--color-text-secondary)] hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-text-muted)] mb-4">
                            Company
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-[var(--color-text-secondary)] hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-text-muted)] mb-4">
                            Support
                        </h3>
                        <ul className="space-y-3">
                            {footerLinks.support.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-[var(--color-text-secondary)] hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-[var(--color-glass-border)] bg-[#030303]">
                <div className="container-shop py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-[var(--color-text-muted)] font-light">
                        © {new Date().getFullYear()} PREMIUM. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        <span className="text-xs text-[var(--color-text-muted)] font-light">Secure Checkout</span>
                        <div className="flex items-center gap-3 text-[var(--color-text-muted)]">
                            {/* Visa */}
                            <svg width="32" height="20" viewBox="0 0 32 20" fill="currentColor" opacity="0.6">
                                <rect width="32" height="20" rx="3" fill="currentColor" opacity="0.15" />
                                <text x="16" y="13" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor">VISA</text>
                            </svg>
                            {/* Mastercard */}
                            <svg width="32" height="20" viewBox="0 0 32 20" fill="currentColor" opacity="0.6">
                                <rect width="32" height="20" rx="3" fill="currentColor" opacity="0.15" />
                                <circle cx="13" cy="10" r="5" fill="currentColor" opacity="0.3" />
                                <circle cx="19" cy="10" r="5" fill="currentColor" opacity="0.3" />
                            </svg>
                            {/* Amex */}
                            <svg width="32" height="20" viewBox="0 0 32 20" fill="currentColor" opacity="0.6">
                                <rect width="32" height="20" rx="3" fill="currentColor" opacity="0.15" />
                                <text x="16" y="13" textAnchor="middle" fontSize="6" fontWeight="700" fill="currentColor">AMEX</text>
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
