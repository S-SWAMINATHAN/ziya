import Link from 'next/link';
import { IconArrowRight, IconBow, IconHanger, IconNotebook } from '@/components/icons/ZiyaIcons';
import { StaggerReveal, StaggerItem } from '@/components/ui/motion';
import SectionTitle from './SectionTitle';

const categories = [
  {
    name: 'Dresses',
    href: '/products?category=dresses',
    icon: IconHanger,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=500&fit=crop',
  },
  {
    name: 'Accessories',
    href: '/products?category=accessories',
    icon: IconBow,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&h=500&fit=crop',
  },
  {
    name: 'Stationery',
    href: '/products?category=stationery',
    icon: IconNotebook,
    image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=800&h=500&fit=crop',
  },
];

export default function CategorySection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-14 pb-6 sm:px-8 sm:pt-16" aria-labelledby="shop-by-category">
      <SectionTitle id="shop-by-category">Shop by Category</SectionTitle>
      <StaggerReveal className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {categories.map((cat) => (
          <StaggerItem key={cat.name}>
          <Link
            href={cat.href}
            className="group relative block aspect-[16/7] overflow-hidden rounded-xl bg-rose-100 sm:aspect-[15/8]"
          >
            <img
              src={cat.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-rose-800/15 to-rose-900/60" />
            <div className="absolute inset-y-0 right-0 flex flex-col items-end justify-center pr-5 text-right text-white sm:pr-6">
              <cat.icon draw className="mb-1.5 h-8 w-8 text-white/90 drop-shadow-sm" />
              <h3 className="font-serif text-2xl font-medium drop-shadow-sm sm:text-[1.7rem]">{cat.name}</h3>
              <span className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-medium">
                Shop Now <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
          </StaggerItem>
        ))}
      </StaggerReveal>
    </section>
  );
}
