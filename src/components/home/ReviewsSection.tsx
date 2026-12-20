'use client';
import { useEffect, useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { EASE_SMOOTH } from '@/lib/easing';
import { IconStar, IconCheckCircle, IconHeartChat } from '@/components/icons/ZiyaIcons';
import KineticText, { UnveilText } from '@/components/ui/KineticText';
import { BlossomBranch } from '@/components/Blossoms';

interface Review {
  _id: string;
  userName: string;
  userAvatar: string | null;
  rating: number;
  comment: string;
  productName: string;
  isVerifiedPurchase: boolean;
}

function Stars({ rating, className = 'h-4 w-4' }: { rating: number; className?: string }) {
  return (
    <span className="flex gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <IconStar key={i} filled={i < rating} className={`${className} ${i < rating ? 'text-amber-400' : 'text-ink/15'}`} />
      ))}
    </span>
  );
}

const TONES = ['bg-rose-500', 'bg-rose-700', 'bg-berry', 'bg-rose-400'];

function Avatar({ name, src }: { name: string; src: string | null }) {
  if (src) return <img src={src} alt="" className="h-10 w-10 rounded-full object-cover ring-2 ring-rose-100" />;
  const initials = name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
  return (
    <span className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-white ring-2 ring-rose-100 ${TONES[name.charCodeAt(0) % TONES.length]}`}>
      {initials}
    </span>
  );
}

const card: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_SMOOTH } },
};

/** Featured customer reviews; hidden until the API returns at least one. */
export default function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stats, setStats] = useState({ avgRating: 0, total: 0 });

  useEffect(() => {
    fetch('/api/reviews/featured')
      .then((r) => r.json())
      .then((d) => {
        setReviews(d.reviews || []);
        setStats(d.stats || { avgRating: 0, total: 0 });
      })
      .catch(() => {});
  }, []);

  if (reviews.length === 0) return null;

  return (
    <section className="relative overflow-hidden bg-blush py-10 sm:py-16" aria-labelledby="reviews-title">
      <BlossomBranch className="absolute -left-8 -top-8 hidden w-40 opacity-80 md:block" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-7 text-center sm:mb-10">
          <UnveilText inView className="text-[11px] font-semibold uppercase tracking-[0.32em] text-rose-500">Reviews</UnveilText>
          <h2 id="reviews-title" className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            <KineticText text="Loved by our customers" by="word" inView />
          </h2>
          {stats.avgRating > 0 && stats.total > 0 && (
            <motion.div
              className="mt-4 flex items-center justify-center gap-2 text-sm text-ink/70"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Stars rating={Math.round(stats.avgRating)} className="h-5 w-5" />
              <span><strong className="font-semibold text-ink">{stats.avgRating}</strong> out of 5 from {stats.total.toLocaleString('en-IN')} reviews</span>
            </motion.div>
          )}
        </div>

        <motion.ul
          className="hide-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          {reviews.slice(0, 4).map((r) => (
            <motion.li
              key={r._id}
              variants={card}
              className="group flex w-[82%] shrink-0 snap-center flex-col rounded-2xl border sm:w-auto border-rose-100 bg-white p-5 shadow-[0_4px_18px_-12px_rgba(132,32,71,0.35)] transition-[transform,box-shadow] duration-300 ease-smooth hover:-translate-y-1 hover:shadow-[0_16px_32px_-14px_rgba(132,32,71,0.45)]"
            >
              <Stars rating={r.rating} />
              <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-ink/75">{r.comment}</p>
              <div className="mt-5 flex items-center gap-3 border-t border-rose-50 pt-4">
                <Avatar name={r.userName} src={r.userAvatar} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">{r.userName}</p>
                  {r.isVerifiedPurchase ? (
                    <p className="flex items-center gap-1 truncate text-[11px] text-rose-600">
                      <IconCheckCircle className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">Bought {r.productName}</span>
                    </p>
                  ) : (
                    <p className="flex items-center gap-1 text-[11px] text-ink/50"><IconHeartChat className="h-3.5 w-3.5" /> Customer</p>
                  )}
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
