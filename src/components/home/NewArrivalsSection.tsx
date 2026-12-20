'use client';
import ProductRail from './ProductRail';
import { IconHanger } from '@/components/icons/ZiyaIcons';

export default function NewArrivalsSection() {
  return (
    <ProductRail
      title="New Arrivals"
      eyebrow="Just landed"
      icon={IconHanger}
      badge="New"
      href="/products?new=true"
      query="new=true&limit=10"
    />
  );
}
