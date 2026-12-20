import Link from 'next/link';
import Image from 'next/image';
import { IconArrowRight } from '@/components/icons/ZiyaIcons';
import { ScrollReveal, scaleUp } from '@/components/ui/motion';
import { BlossomBranch } from '@/components/Blossoms';

// Swap for a dedicated campaign photo when one is ready; the crop below favours the left two models.
const PROMO_IMAGE = '/homepage-image.jpg';

export default function BannerSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-8">
      <ScrollReveal variants={scaleUp}>
      <div className="relative grid overflow-hidden rounded-3xl border border-rose-200 bg-[linear-gradient(100deg,#fdeef2,#fbe1e9)] sm:grid-cols-[1.15fr_1fr]">
        <div className="group relative h-44 overflow-hidden sm:h-auto sm:min-h-[150px]">
          <Image
            src={PROMO_IMAGE}
            alt="Ziyakart models in soft Korean-style looks"
            fill
            sizes="(max-width: 640px) 100vw, 600px"
            className="object-cover object-[30%_26%] transition-transform duration-[1.2s] ease-smooth group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#fdeef2] max-sm:bg-gradient-to-b max-sm:to-[#fbe1e9]" />
          <BlossomBranch className="absolute -left-3 -top-3 w-28 sm:w-36" />
        </div>
        <div className="relative flex flex-col items-center justify-center px-6 py-7 text-center sm:py-8">
          <BlossomBranch className="absolute -bottom-6 -right-4 hidden w-28 rotate-180 opacity-80 sm:block" />
          <p className="font-serif text-2xl leading-snug text-ink sm:text-[1.9rem]">
            A little more love,
            <br />a lot more style.
          </p>
          <Link
            href="/products"
            className="group relative mt-4 inline-flex items-center gap-1.5 rounded-full bg-rose-500 px-5 py-2.5 text-[13px] font-semibold text-white shadow-md shadow-rose-500/25 transition-[background-color,transform] duration-150 hover:bg-rose-600 active:scale-[0.97]"
          >
            Explore the Collection <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}
