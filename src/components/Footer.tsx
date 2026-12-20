'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { IconMail, IconPhone, IconHeart } from '@/components/icons/ZiyaIcons';

const columns = [
  {
    title: 'Shop',
    links: [
      { label: 'New In', href: '/products?new=true' },
      { label: 'Dresses', href: '/products?category=dresses' },
      { label: 'Accessories', href: '/products?category=accessories' },
      { label: 'Stationery', href: '/products?category=stationery' },
    ],
  },
  {
    title: 'About',
    links: [
      { label: 'Our Story', href: '/about' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Track Order', href: '/track-order' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Shipping Policy', href: '/shipping' },
      { label: 'My Orders', href: '/orders' },
      { label: 'My Account', href: '/profile' },
      { label: 'Favourites', href: '/profile?tab=favourites' },
    ],
  },
];

const socials = [
  { icon: FaInstagram, label: 'Instagram', href: 'https://www.instagram.com/ziya.thefashioncloset' },
  { icon: FaFacebookF, label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61590776248533' },
  { icon: FaWhatsapp, label: 'WhatsApp', href: 'https://wa.me/919003828556' },
];

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;

  return (
    <footer className="bg-berry text-white">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-24 sm:px-8 lg:pb-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_1fr_1fr_1fr_1.4fr]">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-serif text-[2.1rem] font-semibold leading-none" aria-label="ZiyaKart home">
              ZiyaKart
            </Link>
            <p className="mt-2 text-sm text-white/80">Fashion • Lifestyle • More</p>
            <ul className="mt-5 flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 text-white/90 transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-berry"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-sm font-semibold">{col.title}</h2>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-white/80 transition hover:text-white hover:underline underline-offset-4">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 md:col-span-1">
            <h2 className="text-sm font-semibold">Contact Us</h2>
            <ul className="mt-3 space-y-3 text-sm text-white/85">
              <li>
                <a href="mailto:ziyasupport@gmail.com" className="group flex items-center gap-2.5 hover:text-white">
                  <IconMail className="h-5 w-5 shrink-0" /> ziyasupport@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+919003828556" className="group flex items-center gap-2.5 hover:text-white">
                  <IconPhone className="h-5 w-5 shrink-0" /> +91 90038 28556
                </a>
              </li>
              <li className="pl-[1.875rem] text-xs text-white/70">
                Mon – Sat, 10 AM – 7 PM
                <br />
                Queries after hours are answered the next working day.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/20 pt-5 text-xs text-white/75 sm:flex-row">
          <p>© {new Date().getFullYear()} ZiyaKart. All rights reserved.</p>
          <p className="text-center leading-relaxed">
            Developed by{' '}
            <a href="https://myloginn.com" target="_blank" rel="noopener" className="font-semibold text-white underline-offset-4 hover:underline">
              MyLoginn Tech
            </a>
            , a software development company.
          </p>
          <p className="group flex items-center gap-1.5">
            A little more lovely. <IconHeart className="h-4 w-4" />
          </p>
        </div>
      </div>
    </footer>
  );
}
