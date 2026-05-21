'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
      // Form reset logic optionally here
      setTimeout(() => setIsSubmitted(false), 4000); // resets after 4 seconds
    }
  };

  return (
    <section className="relative py-24 sm:py-32 bg-[var(--color-background)] overflow-hidden border-t border-[var(--color-border)]">
      {/* Abstract Background Shapes */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-accent)] opacity-[0.05] blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white opacity-[0.02] blur-[100px] rounded-full pointer-events-none" />

      <div className="container-shop relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 40 }}
          className="max-w-4xl mx-auto rounded-3xl overflow-hidden relative"
        >
          {/* Glassmorphism Card */}
          <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl pointer-events-none" />
          
          <div className="relative p-8 sm:p-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
                Get on the List
              </h2>
              <p className="text-lg text-white/60 mb-10 max-w-xl mx-auto font-light">
                Join our private newsletter for exclusive access to upcoming drops, curated design inspiration, and special events.
              </p>
            </motion.div>

            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/10 rounded-2xl max-w-md mx-auto"
                >
                  <CheckCircle2 className="w-12 h-12 text-[var(--color-success)] mb-3" />
                  <h3 className="text-xl font-medium text-white mb-1">Welcome aboard!</h3>
                  <p className="text-sm text-white/60">Thank you for subscribing. Check your inbox soon.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto relative group"
                >
                  <div className="relative flex-1">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      required
                      className="w-full px-6 py-4 bg-black/40 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white/60 focus:ring-1 focus:ring-white/60 transition-all rounded-full"
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-neutral-200 transition-all active:scale-95"
                  >
                    Subscribe
                    <Send className="w-4 h-4" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-xs text-white/40 mt-8"
            >
              By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
