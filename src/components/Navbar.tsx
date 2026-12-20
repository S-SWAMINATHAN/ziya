'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useNavbar } from '@/context/NavbarContext';
import {
  IconBag, IconUser, IconSearch, IconMenu, IconClose, IconHeart, IconChevronDown,
  IconLogout, IconSettings, IconParcel,
} from '@/components/icons/ZiyaIcons';
import { useWishlist } from '@/context/WishlistContext';
import { motion, AnimatePresence } from 'framer-motion';
import ConfirmDialog from '@/components/ConfirmDialog';

type NavLink = { label: string; href: string; children?: { label: string; href: string }[] };

const categoryMenu = (cat: string, noun: string) => [
  { label: `All ${noun}`, href: `/products?category=${cat}` },
  { label: 'New arrivals', href: `/products?category=${cat}&new=true` },
  { label: 'Trending now', href: `/products?category=${cat}&trending=true` },
];

const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Accessories',
    href: '/products?category=accessories',
    children: [
      { label: 'All accessories', href: '/products?category=accessories' },
      { label: 'Earrings', href: '/products?category=accessories&subcategory=Earring' },
      { label: 'Bracelets', href: '/products?category=accessories&subcategory=Bracelet' },
      { label: 'Chains', href: '/products?category=accessories&subcategory=Chain' },
      { label: 'Hair accessories', href: '/products?category=accessories&subcategory=Hair%20Accessories' },
      { label: 'Anti-tarnish jewellery', href: '/products?category=accessories&subcategory=Anti%20Tarnish%20Jewellery' },
    ],
  },
  { label: 'Stationery', href: '/products?category=stationery', children: categoryMenu('stationery', 'stationery') },
  { label: 'Dresses', href: '/products?category=dresses', children: categoryMenu('dresses', 'dresses') },
  { label: 'About', href: '/about' },
];

function Badge({ n }: { n: number }) {
  return (
    <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold leading-none text-white">
      {n > 9 ? '9+' : n}
    </span>
  );
}

const iconBtn = 'group relative p-2 rounded-full text-ink/80 hover:text-rose-600 hover:bg-rose-50 transition-colors';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartBounce, setCartBounce] = useState(false);
  const [showSignOutDialog, setShowSignOutDialog] = useState(false);
  const { searchOpen, setSearchOpen } = useNavbar();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { itemCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { user, logout, isAdmin } = useAuth();
  const prevItemCount = useRef(itemCount);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (itemCount > prevItemCount.current) {
      setCartBounce(true);
      setTimeout(() => setCartBounce(false), 700);
    }
    prevItemCount.current = itemCount;
  }, [itemCount]);

  useEffect(() => setMobileOpen(false), [pathname, searchParams]);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchInputRef.current?.focus(), 150);
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const isActiveLink = (href: string) => {
    if (href === '/') return pathname === '/';
    const cat = new URL(href, 'http://x').searchParams.get('category');
    if (cat && pathname === '/products') return searchParams.get('category') === cat;
    return pathname === href;
  };

  if (pathname.startsWith('/admin')) return null;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        {/* Announcement */}
        <div className="flex h-8 items-center justify-center bg-rose-500 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
          <span className="group flex items-center">
            <IconParcel className="mr-2.5 h-4 w-4 animate-[ziHop_2.4s_ease-in-out_infinite] motion-reduce:animate-none" />
            Free shipping on orders above ₹999
          </span>
        </div>

        <div className={`transition-shadow duration-300 bg-white/90 backdrop-blur-md ${scrolled ? 'shadow-[0_6px_24px_-12px_rgba(132,32,71,0.35)]' : 'border-b border-rose-100'}`}>
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <div className="flex h-16 items-center justify-between gap-4">
              {/* Wordmark */}
              <Link href="/" className="shrink-0 font-serif text-[28px] font-semibold leading-none text-ink" aria-label="ZiyaKart home">
                Ziya<span className="text-rose-500">Kart</span>
              </Link>

              {/* Desktop nav */}
              <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
                {navLinks.map((link) => {
                  const active = isActiveLink(link.href);
                  const linkCls = `relative flex items-center gap-1 py-2 text-sm font-medium transition-colors ${active ? 'text-rose-600' : 'text-ink hover:text-rose-600'}`;
                  if (!link.children) {
                    return (
                      <Link key={link.label} href={link.href} className={linkCls} aria-current={active ? 'page' : undefined}>
                        {link.label}
                        {active && <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-rose-500" />}
                      </Link>
                    );
                  }
                  return (
                    <div key={link.label} className="group/menu relative">
                      <Link href={link.href} className={linkCls} aria-haspopup="true" aria-current={active ? 'page' : undefined}>
                        {link.label}
                        <IconChevronDown className="h-3.5 w-3.5 transition-transform group-hover/menu:rotate-180 group-focus-within/menu:rotate-180" />
                        {active && <span className="absolute -bottom-0.5 left-0 right-4 h-0.5 rounded-full bg-rose-500" />}
                      </Link>
                      <div className="invisible absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 origin-top -translate-y-1 scale-[0.97] pt-2 opacity-0 transition-[opacity,transform,visibility] duration-200 ease-smooth group-hover/menu:visible group-hover/menu:translate-y-0 group-hover/menu:scale-100 group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:translate-y-0 group-focus-within/menu:scale-100 group-focus-within/menu:opacity-100">
                        <ul className="rounded-2xl border border-rose-100 bg-white p-2 shadow-[0_18px_40px_-18px_rgba(132,32,71,0.4)]">
                          {link.children.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} className="block rounded-xl px-3 py-2 text-sm text-ink/80 hover:bg-rose-50 hover:text-rose-600">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </nav>

              {/* Actions */}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setSearchOpen(!searchOpen)}
                  className={`${iconBtn} ${searchOpen ? 'bg-rose-50 text-rose-600' : ''}`}
                  aria-label={searchOpen ? 'Close search' : 'Search'}
                  aria-expanded={searchOpen}
                >
                  {searchOpen ? <IconClose className="h-5 w-5" /> : <IconSearch className="h-5 w-5" />}
                </button>

                {/* Wishlist, cart and account live in the bottom nav on mobile */}
                <Link href="/profile?tab=favourites" aria-label="Wishlist" className={`${iconBtn} hidden lg:block`}>
                  <IconHeart className="h-5 w-5" />
                  {wishlistCount > 0 && <Badge n={wishlistCount} />}
                </Link>

                <Link href="/cart" aria-label="Cart" className={`${iconBtn} hidden lg:block`}>
                  <motion.span
                    className="block"
                    animate={cartBounce ? { y: [0, -6, 2, -3, 0] } : {}}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  >
                    <IconBag className="h-5 w-5" />
                  </motion.span>
                  {itemCount > 0 && <Badge n={itemCount} />}
                </Link>

                {user ? (
                  <div className="group/menu relative hidden lg:block">
                    <button type="button" className="flex items-center rounded-full p-1.5" aria-label="Account" aria-haspopup="true">
                      {user.avatar ? (
                        <img src={user.avatar} alt="" className="h-7 w-7 rounded-full object-cover ring-2 ring-rose-200" />
                      ) : (
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-100 text-xs font-bold text-rose-700">
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </button>
                    <div className="invisible absolute right-0 top-full z-50 w-56 origin-top-right -translate-y-1 scale-[0.97] pt-2 opacity-0 transition-[opacity,transform,visibility] duration-200 ease-smooth group-hover/menu:visible group-hover/menu:translate-y-0 group-hover/menu:scale-100 group-hover/menu:opacity-100 group-focus-within/menu:visible group-focus-within/menu:translate-y-0 group-focus-within/menu:scale-100 group-focus-within/menu:opacity-100">
                      <div className="rounded-2xl border border-rose-100 bg-white py-1.5 shadow-[0_18px_40px_-18px_rgba(132,32,71,0.4)]">
                        <div className="border-b border-rose-100 px-4 py-2.5">
                          <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
                          <p className="truncate text-xs text-ink/50">{user.email}</p>
                        </div>
                        <Link href="/profile" className="group flex items-center gap-2.5 px-4 py-2 text-sm text-ink/80 hover:bg-rose-50 hover:text-rose-600">
                          <IconUser className="h-4 w-4" /> My profile
                        </Link>
                        <Link href="/profile?tab=favourites" className="group flex items-center gap-2.5 px-4 py-2 text-sm text-ink/80 hover:bg-rose-50 hover:text-rose-600">
                          <IconHeart className="h-4 w-4" /> My favourites
                          {wishlistCount > 0 && <span className="ml-auto rounded-full bg-rose-100 px-1.5 text-[10px] font-bold text-rose-700">{wishlistCount}</span>}
                        </Link>
                        <Link href="/orders" className="group flex items-center gap-2.5 px-4 py-2 text-sm text-ink/80 hover:bg-rose-50 hover:text-rose-600">
                          <IconParcel className="h-4 w-4" /> My orders
                        </Link>
                        {isAdmin && (
                          <Link href="/admin" className="group flex items-center gap-2.5 px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50">
                            <IconSettings className="h-4 w-4" /> Admin panel
                          </Link>
                        )}
                        <div className="mt-1 border-t border-rose-100 pt-1">
                          <button
                            type="button"
                            onClick={() => setShowSignOutDialog(true)}
                            className="group flex w-full items-center gap-2.5 px-4 py-2 text-sm text-ink/60 hover:bg-red-50 hover:text-red-500"
                          >
                            <IconLogout className="h-4 w-4" /> Sign out
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link href="/auth/login" aria-label="Sign in" className={`${iconBtn} hidden lg:block`}>
                    <IconUser className="h-5 w-5" />
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className={`${iconBtn} lg:hidden`}
                  aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={mobileOpen}
                >
                  {mobileOpen ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Search bar */}
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${searchOpen ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
              <form onSubmit={handleSearch} className="flex gap-2 border-t border-rose-100 pb-3 pt-3" role="search">
                <div className="relative flex-1">
                  <IconSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search dresses, accessories, stationery..."
                    aria-label="Search products"
                    className="w-full rounded-full border border-rose-200 bg-white py-2.5 pl-10 pr-4 text-sm text-ink focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
                  />
                </div>
                <button type="submit" className="rounded-full bg-rose-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-rose-600">
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                key="mobile-backdrop"
                className="fixed inset-0 top-24 z-40 bg-ink/10 lg:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileOpen(false)}
              />
              <motion.div
                key="mobile-menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-50 overflow-hidden border-b border-rose-100 bg-white shadow-xl lg:hidden"
              >
                <nav className="space-y-1 px-4 pb-2 pt-3" aria-label="Mobile">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActiveLink(link.href) ? 'bg-rose-50 text-rose-600' : 'text-ink hover:bg-rose-50 hover:text-rose-600'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-1 border-t border-rose-100 px-4 pb-4 pt-3">
                  {user ? (
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 rounded-2xl bg-rose-50 px-4 py-3">
                        {user.avatar ? (
                          <img src={user.avatar} alt="" className="h-9 w-9 flex-shrink-0 rounded-full object-cover ring-2 ring-rose-200" />
                        ) : (
                          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-rose-200 text-sm font-bold text-rose-800">
                            {user.name.charAt(0).toUpperCase()}
                          </span>
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
                          <p className="truncate text-xs text-ink/50">{user.email}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowSignOutDialog(true)}
                        className="flex w-full items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-50"
                      >
                        <IconLogout className="h-4 w-4" /> Sign out
                      </button>
                    </div>
                  ) : (
                    <Link
                      href="/auth/login"
                      onClick={() => setMobileOpen(false)}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-rose-500 py-2.5 text-sm font-semibold text-white"
                    >
                      <IconUser className="h-4 w-4" /> Sign in
                    </Link>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      <ConfirmDialog
        open={showSignOutDialog}
        type="signout"
        title="Sign out?"
        message="You'll need to sign in again to access your account, cart, and orders."
        confirmLabel="Sign Out"
        cancelLabel="Stay"
        onConfirm={async () => { await logout(); setMobileOpen(false); setShowSignOutDialog(false); }}
        onCancel={() => setShowSignOutDialog(false)}
      />
    </>
  );
}
