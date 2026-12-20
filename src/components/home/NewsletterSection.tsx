'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlossomBranch } from '@/components/Blossoms';
import { IconMail } from '@/components/icons/ZiyaIcons';
import { ScrollReveal } from '@/components/ui/motion';

type Status = { kind: 'idle' | 'sending' | 'done' | 'error'; text?: string; code?: string };

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not subscribe. Check the email and try again.');
      setStatus({ kind: 'done', text: data.message, code: data.couponCode });
      setEmail('');
    } catch (err) {
      setStatus({ kind: 'error', text: err instanceof Error ? err.message : 'Could not subscribe. Try again.' });
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 pb-8 pt-4 sm:px-8 sm:pb-12 sm:pt-6">
      <ScrollReveal>
      <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(100deg,#fdeef2,#fff7f9_55%,#fdeef2)] px-6 py-7 sm:px-12">
        <BlossomBranch className="absolute -left-6 -bottom-10 w-24 -scale-y-100 opacity-90" />
        <BlossomBranch className="absolute -right-6 -top-8 w-24 -scale-x-100 opacity-90" />
        <div className="relative flex flex-col items-center gap-5 md:flex-row md:justify-between">
          <div className="text-center md:pl-16 md:text-left">
            <h2 className="group inline-flex items-center gap-2 font-serif text-2xl text-ink">
              Let&apos;s stay in touch <IconMail draw className="h-6 w-6 text-rose-500" />
            </h2>
            <p className="mt-1 text-[13px] text-ink/65">Be the first to know about new arrivals, exclusive offers and more.</p>
          </div>
          <div className="w-full max-w-md">
            <form onSubmit={subscribe} className="flex rounded-full border border-rose-200 bg-white p-1 shadow-sm focus-within:ring-2 focus-within:ring-rose-200">
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="min-w-0 flex-1 bg-transparent px-4 text-sm text-ink placeholder:text-ink/40 focus:outline-none"
              />
              <button
                type="submit"
                disabled={status.kind === 'sending'}
                className="rounded-full bg-rose-500 px-6 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-rose-600 active:scale-[0.97] disabled:opacity-60"
              >
                {status.kind === 'sending' ? 'Subscribing…' : 'Subscribe'}
              </button>
            </form>
            <div aria-live="polite" className="mt-2 min-h-5">
              <AnimatePresence mode="wait">
                {status.text && (
                  <motion.p
                    key={status.kind + status.text}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.2 }}
                    className={`text-center text-xs md:text-left ${status.kind === 'error' ? 'text-red-600' : 'text-ink/70'}`}
                  >
                    {status.text}
                    {status.code && <> Your code: <strong className="font-semibold text-rose-700">{status.code}</strong></>}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}
