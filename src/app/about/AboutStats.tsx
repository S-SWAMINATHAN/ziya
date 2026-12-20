'use client';
import { useEffect, useState } from 'react';

type Stats = { productCount: number; customerCount: number; avgRating: number };

/** Live store numbers from /api/stats. Tiles with no data yet are left out rather than faked. */
export default function AboutStats() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch('/api/stats').then((r) => r.json()).then(setStats).catch(() => setStats(null));
  }, []);

  const tiles = stats
    ? [
        { value: stats.customerCount, label: 'Happy customers', show: stats.customerCount > 0, fmt: (n: number) => `${n.toLocaleString('en-IN')}+` },
        { value: stats.productCount, label: 'Pieces in store', show: stats.productCount > 0, fmt: (n: number) => n.toLocaleString('en-IN') },
        { value: stats.avgRating, label: 'Average rating', show: stats.avgRating > 0, fmt: (n: number) => `${n} ★` },
      ].filter((t) => t.show)
    : [];

  if (tiles.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-8" aria-label="Ziyakart in numbers">
      <dl className="grid gap-4 rounded-3xl bg-blush p-6 sm:grid-cols-3 sm:p-8">
        {tiles.map((t) => (
          <div key={t.label} className="flex flex-col-reverse text-center">
            <dt className="mt-1 text-sm text-ink/70">{t.label}</dt>
            <dd className="font-serif text-3xl font-semibold text-rose-700">{t.fmt(t.value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
