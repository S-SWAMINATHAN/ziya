'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { EASE_SMOOTH } from '@/lib/easing';
import { BlossomBranch, FallingPetals } from '@/components/Blossoms';
import KineticText, { UnveilText } from '@/components/ui/KineticText';

type Crumb = { label: string; href?: string };

/** Blush page header shared by every storefront page: unveiled eyebrow, kinetic serif title, optional crumbs and copy. */
export default function PageHero({
  title,
  eyebrow,
  sub,
  crumbs,
  center,
  children,
}: {
  title: string;
  eyebrow?: string;
  sub?: React.ReactNode;
  crumbs?: Crumb[];
  center?: boolean;
  children?: React.ReactNode;
}) {
  const after = (d: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: EASE_SMOOTH, delay: d },
  });
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(100deg,#fff7f9,#fdeef2_50%,#f9dfe7)]">
      <BlossomBranch className="absolute -right-6 -top-6 hidden w-56 -scale-x-100 opacity-90 sm:block" />
      <FallingPetals />
      <div className={`relative mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-14 ${center ? 'text-center' : ''}`}>
        {crumbs && (
          <motion.nav aria-label="Breadcrumb" className={`mb-4 flex items-center gap-1.5 text-xs text-ink/60 ${center ? 'justify-center' : ''}`} {...after(0)}>
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden="true">/</span>}
                {c.href ? <Link href={c.href} className="hover:text-rose-600">{c.label}</Link> : <span className="text-ink">{c.label}</span>}
              </span>
            ))}
          </motion.nav>
        )}
        {eyebrow && (
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-rose-500">
            <UnveilText delay={0.05}>{eyebrow}</UnveilText>
          </p>
        )}
        <h1 className="font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          <KineticText key={title} text={title} by={title.length > 22 ? 'word' : 'char'} delay={0.12} />
        </h1>
        {sub && (
          <motion.div className={`mt-3 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-[15px] ${center ? 'mx-auto' : ''}`} {...after(0.55)}>
            {sub}
          </motion.div>
        )}
        {children && <motion.div {...after(0.7)}>{children}</motion.div>}
      </div>
    </section>
  );
}
