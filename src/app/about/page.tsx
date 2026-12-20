import Image from 'next/image';
import Link from 'next/link';
import { IconArrowRight, IconHanger, IconHeartChat, IconTag, IconParcel } from '@/components/icons/ZiyaIcons';
import { ScrollReveal, StaggerReveal, StaggerItem, slideLeft, slideRight } from '@/components/ui/motion';
import PageHero from '@/components/PageHero';
import AboutStats from './AboutStats';

const promises = [
  { icon: IconHanger, title: 'Curated finds', description: 'Thoughtful selections that blend trend, comfort, and timeless appeal.' },
  { icon: IconHeartChat, title: 'Personal service', description: 'Friendly support from order placement through delivery and beyond.' },
  { icon: IconTag, title: 'Transparent pricing', description: 'No hidden platform fees. You pay the listed price plus standard shipping.' },
  { icon: IconParcel, title: 'Gift-ready style', description: 'Coordinated combos and accessories for effortless gifting.' },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero eyebrow="About Us" title="Our Story" crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]} />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:py-16">
        <ScrollReveal variants={slideLeft} className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-rose-100 shadow-[0_24px_60px_-30px_rgba(132,32,71,0.5)]">
            <Image
              src="/Uma%20Ziyakart.jpg"
              alt="The Ziyakart founders at the store launch"
              fill
              className="object-cover object-[55%_30%]"
              sizes="(max-width: 1024px) 100vw, 540px"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal variants={slideRight}>
          <h2 className="font-serif text-3xl text-ink sm:text-4xl">A little more lovely.</h2>
          <p className="mt-5 max-w-prose text-[15px] leading-7 text-ink/75">
            Ziyakart began with a simple idea: bring elegant style and personal care together in one enjoyable shopping experience.
            From Korean-inspired apparel and accessories to antique jewellery and handbags, every item is chosen for its charm,
            quality, and personality.
          </p>
          <p className="mt-4 max-w-prose text-[15px] leading-7 text-ink/75">
            We serve customers who appreciate beautiful design, honest service, and the comfort of a store that listens.
            Our goal is to make every order feel special, whether you&apos;re shopping for yourself or sending a gift.
          </p>
          <Link
            href="/products"
            className="group mt-7 inline-flex items-center gap-1.5 rounded-full bg-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-rose-500/25 transition-[background-color,transform] duration-150 hover:bg-rose-600 active:scale-[0.97]"
          >
            Shop the collection <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>
      </section>

      <AboutStats />

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-8">
        <h2 className="font-serif text-2xl text-ink sm:text-3xl">What you can count on</h2>
        <StaggerReveal className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p) => (
            <StaggerItem key={p.title} className="group rounded-2xl border border-rose-100 bg-white p-5 transition-[transform,box-shadow] duration-300 ease-smooth hover:-translate-y-1 hover:shadow-[0_14px_30px_-18px_rgba(132,32,71,0.45)]">
              <p.icon draw className="h-8 w-8 text-rose-500" />
              <h3 className="mt-3 font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.description}</p>
            </StaggerItem>
          ))}
        </StaggerReveal>
        <p className="mt-8 text-sm text-ink/70">
          Questions or want styling help?{' '}
          <Link href="/contact" className="font-semibold text-rose-600 underline-offset-4 hover:underline">Contact us</Link> anytime.
        </p>
      </section>
    </div>
  );
}
