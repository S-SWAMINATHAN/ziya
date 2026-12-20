'use client';
import ProductRail from './ProductRail';
import { IconTrend } from '@/components/icons/ZiyaIcons';

export default function TrendingSection() {
  return (
    <ProductRail
      title="Trending Now"
      eyebrow="Popular"
      live
      tint
      icon={IconTrend}
      badge="Trending"
      href="/products?trending=true"
      query="trending=true&limit=10"
    />
  );
}
