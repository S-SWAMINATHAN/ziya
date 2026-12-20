'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { IconBag, IconHeart, IconCheck, IconStar } from '@/components/icons/ZiyaIcons';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import toast from 'react-hot-toast';

interface Product {
  _id: string;
  name: string;
  price: number;
  discountPrice?: number;
  images: string[];
  category: string;
  rating: number;
  reviewCount: number;
  stock: number;
  isNew?: boolean;
  isTrending?: boolean;
  gstEnabled?: boolean;
}

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=400&fit=crop';

export default function ProductCard({ product, badge }: { product: Product; badge?: string }) {
  const [justAdded, setJustAdded] = useState(false);
  const router = useRouter();
  const { addItem, items: cartItems } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const inCart = cartItems.some((i) => i.productId === product._id);
  const liked = isWishlisted(product._id);
  const soldOut = product.stock <= 0;
  const [first, second] = product.images;
  const price = product.discountPrice || product.price;
  const off = product.discountPrice ? Math.round((1 - product.discountPrice / product.price) * 100) : 0;
  const rating = Math.round(product.rating || 0);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inCart) { router.push('/cart'); return; }
    if (justAdded || soldOut) return;
    addItem({
      productId: product._id,
      name: product.name,
      price,
      image: first || '',
      quantity: 1,
      stock: product.stock,
      gstEnabled: product.gstEnabled ?? true,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
    toast.success('Added to bag');
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggle({
      productId: product._id,
      name: product.name,
      price: product.price,
      discountPrice: product.discountPrice,
      image: first || '',
      category: product.category,
    });
    if (!liked) toast('Saved to favourites ♡');
  };

  return (
    <Link
      href={`/products/${product._id}`}
      className="group/card block h-full rounded-xl border border-rose-100 bg-white p-1.5 shadow-[0_4px_18px_-12px_rgba(132,32,71,0.35)] transition-[transform,box-shadow] duration-300 ease-smooth hover:-translate-y-1 hover:shadow-[0_16px_32px_-14px_rgba(132,32,71,0.45)] active:scale-[0.99]"
    >
      <div className="relative aspect-[6/5] overflow-hidden rounded-lg bg-rose-50">
        <img
          src={first || FALLBACK_IMG}
          alt={product.name}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition duration-500 ${second ? 'group-hover/card:opacity-0' : 'group-hover/card:scale-[1.04]'}`}
        />
        {second && (
          <img src={second} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover/card:opacity-100" />
        )}

        {(badge || off > 0) && (
          <div className="absolute left-2 top-2 z-10 flex flex-col items-start gap-1">
            {badge && <span className="rounded-full bg-rose-500 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm">{badge}</span>}
            {off > 0 && <span className="rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold text-rose-700 shadow-sm">-{off}%</span>}
          </div>
        )}

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={liked ? 'Remove from favourites' : 'Save to favourites'}
          aria-pressed={liked}
          className="group absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 shadow-sm transition-transform duration-150 active:scale-90"
        >
          {/* Re-keyed on toggle so the heart pops each time it changes */}
          <motion.span key={String(liked)} initial={{ scale: 0.55 }} animate={{ scale: 1 }} transition={{ type: 'spring', duration: 0.35, bounce: 0.3 }} className="flex">
            <IconHeart filled={liked} className={`h-[18px] w-[18px] ${liked ? 'text-rose-500' : 'text-ink/70'}`} />
          </motion.span>
        </button>

        {soldOut ? (
          <div className="absolute inset-0 flex items-center justify-center bg-ink/35">
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink">Sold out</span>
          </div>
        ) : (
          <div className="absolute inset-x-2 bottom-2 translate-y-[calc(100%+0.75rem)] transition-transform duration-300 ease-smooth group-hover/card:translate-y-0 group-focus-within/card:translate-y-0">
            <button
              type="button"
              onClick={handleAddToCart}
              className={`group flex w-full items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold text-white shadow-md transition-[background-color,transform] duration-150 active:scale-[0.97] ${
                inCart || justAdded ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-500 hover:bg-rose-600'
              }`}
            >
              {justAdded ? <IconCheck className="h-4 w-4" /> : <IconBag className="h-4 w-4" />}
              {justAdded ? 'Added' : inCart ? 'In bag · view' : 'Add to bag'}
            </button>
          </div>
        )}
      </div>

      <div className="px-2 pb-2 pt-2.5">
        {product.category && <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-rose-500">{product.category}</p>}
        <h3 className="mt-0.5 line-clamp-1 text-[13px] font-medium text-ink/90">{product.name}</h3>
        <div className="mt-1 flex items-center gap-1" aria-label={`Rated ${rating} out of 5`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <IconStar key={i} filled={i < rating} className={`h-3 w-3 ${i < rating ? 'text-amber-400' : 'text-ink/15'}`} />
          ))}
          <span className="ml-0.5 text-[10px] text-ink/45">({product.reviewCount || 0})</span>
        </div>
        <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-sm font-bold text-rose-800">₹{price.toLocaleString('en-IN')}</span>
          {product.discountPrice ? (
            <>
              <span className="text-[11px] text-ink/40 line-through">₹{product.price.toLocaleString('en-IN')}</span>
              <span className="rounded-full bg-rose-50 px-1.5 py-px text-[10px] font-semibold text-rose-600">{off}% off</span>
            </>
          ) : null}
        </p>
      </div>
    </Link>
  );
}
