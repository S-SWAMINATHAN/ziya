'use client';
import Link from 'next/link';
import Image from 'next/image';
import { IconArrowRight, IconTrend, IconHanger, IconHeartChat, IconParcel, IconPetalLock } from '@/components/icons/ZiyaIcons';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion';
import { EASE_SMOOTH } from '@/lib/easing';
import { BlossomBranch, FallingPetals } from '@/components/Blossoms';
import KineticText, { UnveilText } from '@/components/ui/KineticText';

const trust = [
  { icon: IconParcel, title: 'Free Shipping', sub: 'On orders above ₹999' },
  { icon: IconHeartChat, title: 'Easy Support', sub: "We're here to help" },
  { icon: IconPetalLock, title: 'Secure Checkout', sub: 'Shop with confidence' },
];

export default function HeroSection() {
  const reduce = useReducedMotion();
  // Editorial parallax: the two headline lines drift apart as the hero scrolls away.
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const driftL = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -70]);
  const driftR = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 70]);
  // One orchestrated load: pill, eyebrow unveil, headline set glyph by glyph, swash, then copy and actions.
  const rise: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18 },
    show: (delay: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_SMOOTH, delay } }),
  };

  return (
    <>
      <section ref={heroRef} className="relative overflow-hidden bg-[linear-gradient(100deg,#fff7f9_0%,#fdeef2_45%,#f9dfe7_100%)]">
        <BlossomBranch className="absolute -left-8 -top-8 w-24 opacity-90 sm:-left-10 sm:-top-10 sm:w-44" />
        <BlossomBranch className="absolute -right-4 -bottom-6 w-44 sm:w-64 rotate-180 opacity-90 hidden md:block" />
        <FallingPetals />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-8 sm:gap-10 sm:px-8 sm:pt-10 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-12">
          {/* Copy */}
          <motion.div
            className="order-2 text-center lg:order-1 lg:text-left"
            initial="hidden"
            animate="show"
          >
            <motion.span variants={rise} custom={0} className="inline-block rounded-full bg-rose-500 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              New collection
            </motion.span>
            <p className="mt-5 text-xs font-medium uppercase tracking-[0.42em] text-ink/80">
              <UnveilText delay={0.15}>Curated elegance</UnveilText>
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.4rem,11.5vw,3.75rem)] font-bold leading-[1.04] text-ink sm:text-6xl xl:text-[5.2rem]">
              <motion.span className="block" style={{ x: driftL }}>
                <KineticText text="Indo Korean" variant="luxe" delay={0.25} />
              </motion.span>
              <motion.span className="relative inline-block text-rose-500" style={{ x: driftR }}>
                <KineticText text="Fashion" variant="luxe" delay={0.55} />
                <motion.svg
                  viewBox="0 0 200 18"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-[2%] h-3 w-[96%] text-rose-300 sm:-bottom-2 sm:h-4"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M3 12C48 5 118 2 197 8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.1, ease: EASE_SMOOTH, delay: 1.45 }}
                  />
                </motion.svg>
              </motion.span>
            </h1>
            <motion.p variants={rise} custom={1.25} className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-ink/75 lg:mx-0">
              Discover timeless pieces inspired by the streets of Seoul, curated with love for the modern woman.
            </motion.p>
            <motion.div variants={rise} custom={1.4} className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 rounded-full bg-rose-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition-[background-color,transform] duration-150 hover:bg-rose-600 active:scale-[0.97]"
              >
                <IconHanger className="h-5 w-5" />
                Explore Collection
                <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/products?new=true"
                className="inline-flex items-center rounded-full border border-ink/25 bg-white/70 px-7 py-3.5 text-sm font-semibold text-ink transition hover:border-rose-400 hover:text-rose-600"
              >
                View All
              </Link>
            </motion.div>
          </motion.div>

          {/* Portrait */}
          <motion.div
            className="relative order-1 mx-auto w-[74%] max-w-[320px] sm:max-w-[400px] lg:order-2 lg:w-full lg:max-w-[480px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="absolute -inset-3 rounded-full border border-white/80" aria-hidden="true" />
            <motion.div
              className="relative aspect-square overflow-hidden rounded-full bg-rose-100 ring-[10px] ring-white/50 shadow-[0_30px_80px_-30px_rgba(170,40,87,0.45)]"
              initial={{ clipPath: 'circle(0% at 50% 50%)' }}
              animate={{ clipPath: 'circle(71% at 50% 50%)' }}
              transition={{ duration: 1.4, ease: EASE_SMOOTH, delay: 0.1 }}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ scale: reduce ? 1 : 1.18 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2.2, ease: EASE_SMOOTH, delay: 0.1 }}
              >
              <Image
                src="/homepage-image.jpg"
                alt="Three women wearing Indo-Korean fashion from Ziyakart"
                fill
                priority
                sizes="(max-width: 1024px) 82vw, 480px"
                className="object-cover"
              />
              </motion.div>
            </motion.div>
            <motion.div
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 sm:bottom-auto sm:left-auto sm:right-0 sm:top-6 sm:translate-x-0"
              initial={{ opacity: 0, scale: 0.9, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', duration: 0.6, bounce: 0.3, delay: 0.7 }}
            >
            <Link href="/products?trending=true" className="group float-soft flex items-center gap-2 whitespace-nowrap rounded-full bg-white/95 py-1.5 pl-1.5 pr-4 sm:gap-2.5 sm:py-2 sm:pl-2 sm:pr-5 shadow-[0_12px_30px_-10px_rgba(170,40,87,0.35)] transition-shadow duration-200 hover:shadow-[0_16px_34px_-10px_rgba(170,40,87,0.5)]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-500 text-white sm:h-9 sm:w-9">
                <IconTrend draw className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-[13px] font-bold tracking-wide text-ink">TRENDING</span>
                <span className="block text-[10px] font-medium text-ink/60">NOW</span>
              </span>
            </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust strip, overlapping the hero edge */}
      <div className="relative z-10 mx-auto -mt-9 max-w-5xl px-4 sm:px-8">
        <motion.ul
          className="grid grid-cols-3 divide-x divide-rose-200/70 rounded-2xl border border-rose-100 bg-white/90 py-3.5 shadow-[0_10px_30px_-18px_rgba(170,40,87,0.4)] backdrop-blur"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_SMOOTH, delay: 0.45 }}
        >
          {trust.map(({ icon: Icon, title, sub }) => (
            <li key={title} className="group flex cursor-default flex-col items-center justify-center gap-1.5 px-2 text-center sm:flex-row sm:gap-3 sm:text-left">
              <Icon draw className="h-7 w-7 shrink-0 text-rose-500" />
              <span className="leading-tight">
                <span className="block text-[12px] font-semibold text-ink sm:text-[13px]">{title}</span>
                <span className="hidden text-[11px] text-ink/60 sm:block">{sub}</span>
              </span>
            </li>
          ))}
        </motion.ul>
      </div>
    </>
  );
}
