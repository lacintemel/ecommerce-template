'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AccountPage() {
    return (
        <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md p-8 bg-[#111111] border border-[var(--color-glass-border)] rounded-2xl shadow-2xl text-center"
            >
                <h1 className="text-3xl font-bold tracking-wider mb-2 text-[var(--color-text-primary)] uppercase">
                    Account
                </h1>
                <p className="text-[var(--color-text-muted)] mb-8">
                    Sign in to manage your orders, saved items, and profile.
                </p>

                <form className="space-y-4 text-left">
                    <div>
                        <label className="block text-sm text-[var(--color-text-secondary)] mb-1">Email</label>
                        <input 
                            type="email" 
                            placeholder="Enter your email" 
                            className="w-full bg-transparent border border-[var(--color-glass-border)] rounded-lg px-4 py-3 text-[var(--color-text-primary)] focus:border-[var(--color-text-secondary)] focus:outline-none transition-colors"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-[var(--color-text-secondary)] mb-1">Password</label>
                        <input 
                            type="password" 
                            placeholder="Enter your password" 
                            className="w-full bg-transparent border border-[var(--color-glass-border)] rounded-lg px-4 py-3 text-[var(--color-text-primary)] focus:border-[var(--color-text-secondary)] focus:outline-none transition-colors"
                        />
                    </div>
                    <div className="flex justify-between items-center text-sm pt-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="accent-[var(--color-accent)]" />
                            <span className="text-[var(--color-text-secondary)]">Remember me</span>
                        </label>
                        <Link href="#" className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors">
                            Forgot Password?
                        </Link>
                    </div>
                    <button type="button" className="w-full bg-[var(--color-text-primary)] text-[var(--color-background)] font-medium rounded-lg py-3 mt-6 hover:bg-[var(--color-text-secondary)] transition-colors">
                        Sign In
                    </button>
                </form>

                <div className="mt-8 pt-6 border-t border-[var(--color-glass-border)]">
                    <p className="text-[var(--color-text-muted)] text-sm">
                        Don't have an account?{' '}
                        <Link href="#" className="text-[var(--color-text-primary)] hover:underline">
                            Create one
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
