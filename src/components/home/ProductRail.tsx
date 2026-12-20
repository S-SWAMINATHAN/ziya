'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { motion } from 'framer-motion';
import { IconArrowLeft, IconArrowRight } from '@/components/icons/ZiyaIcons';
import { EASE_SMOOTH } from '@/lib/easing';
import ProductCard from '@/components/ProductCard';
import KineticText, { UnveilText } from '@/components/ui/KineticText';

type Product = React.ComponentProps<typeof ProductCard>['product'];

type Props = {
  title: string;
  eyebrow: string;
  query: string;
  href: string;
  badge: string;
  icon: React.ComponentType<{ className?: string; draw?: boolean }>;
  live?: boolean;
  tint?: boolean;
};

/** Horizontally scrolling product row with a kinetic header, fed by /api/products. */
export default function ProductRail({ title, eyebrow, query, href, badge, icon: Icon, live, tint }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [edge, setEdge] = useState({ start: true, end: false });
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    axios.get(`/api/products?${query}`)
      .then((r) => setProducts(r.data.products ?? []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [query]);

  const syncEdges = () => {
    const el = trackRef.current;
    if (el) setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
  };

  useEffect(syncEdges, [products]);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  if (!loading && products.length === 0) return null;

  const card = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_SMOOTH } } };
  const item = 'shrink-0 snap-start basis-[calc((100%-0.75rem)/2)] sm:basis-[calc((100%-2rem)/3)] lg:basis-[calc((100%-3rem)/4)] xl:basis-[calc((100%-4rem)/5)]';
  const arrow = 'flex h-10 w-10 items-center justify-center rounded-full border border-rose-100 bg-white text-ink shadow-sm transition-[color,opacity,transform] duration-200 hover:text-rose-600 active:scale-90 disabled:pointer-events-none disabled:opacity-35';

  return (
    <section className={`py-7 sm:py-12 ${tint ? 'bg-[linear-gradient(180deg,#fff5f7,#fff)]' : ''}`} aria-label={title}>
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
          <div>
            <div className="mb-2 flex items-center gap-2.5">
              <UnveilText inView className="text-[11px] font-semibold uppercase tracking-[0.32em] text-rose-500">{eyebrow}</UnveilText>
              {live && (
                <span className="flex items-center gap-1.5 rounded-full bg-rose-500 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inset-0 animate-ping rounded-full bg-white/80 motion-reduce:animate-none" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                  LIVE
                </span>
              )}
            </div>
            <h2 className="group flex items-center gap-3 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                <Icon draw className="h-6 w-6" />
              </span>
              <KineticText text={title} by="char" inView stagger={0.028} />
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" aria-label={`Scroll ${title} left`} onClick={() => scroll(-1)} disabled={edge.start} className={arrow}>
              <IconArrowLeft className="h-4 w-4" />
            </button>
            <button type="button" aria-label={`Scroll ${title} right`} onClick={() => scroll(1)} disabled={edge.end} className={arrow}>
              <IconArrowRight className="h-4 w-4" />
            </button>
            <Link href={href} className="group ml-2 hidden items-center gap-1.5 text-sm font-semibold text-rose-600 hover:text-rose-700 sm:flex">
              View all
              <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <motion.div
          key={loading ? 'loading' : 'ready'}
          ref={trackRef}
          onScroll={syncEdges}
          className="hide-scrollbar -mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-4 pt-1 sm:gap-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
        >
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className={item}>
                  <div className="skeleton aspect-[6/5] rounded-xl" />
                  <div className="skeleton mt-3 h-3 w-1/3 rounded-full" />
                  <div className="skeleton mt-2 h-3 w-3/4 rounded-full" />
                  <div className="skeleton mt-2 h-3 w-1/2 rounded-full" />
                </div>
              ))
            : products.map((p) => (
                <motion.div key={p._id} className={item} variants={card}>
                  <ProductCard product={p} badge={badge} />
                </motion.div>
              ))}
        </motion.div>

        <Link href={href} className="mx-auto mt-2 flex w-fit items-center gap-1.5 text-sm font-semibold text-rose-600 sm:hidden">
          View all {title.toLowerCase()}
          <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
