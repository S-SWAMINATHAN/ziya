'use client';
import { useEffect, useState, useRef, useId } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';
import { useRealtimeStock } from '@/hooks/useRealtimeStock';
import toast from 'react-hot-toast';
import { IconStar, IconBag, IconHeart, IconParcel, IconPetalLock, IconArrowLeft, IconArrowRight, IconChevronDown, IconBagFast, IconCheck, IconHeartChat } from '@/components/icons/ZiyaIcons';
import ProductCard from '@/components/ProductCard';
import SectionTitle from '@/components/home/SectionTitle';
import { EASE_SMOOTH } from '@/lib/easing';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  images: string[];
  category: string;
  sizes?: string[];
  colors?: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isTrending?: boolean;
  tags?: string[];
  brand?: string;
  gstEnabled?: boolean;
}

interface Review {
  _id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title?: string;
  comment: string;
  images?: string[];
  videos?: string[];
  createdAt: string;
  isVerifiedPurchase: boolean;
}

function Accordion({ title, defaultOpen = false, children }: { title: string; defaultOpen?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="border-b border-rose-100">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold text-ink hover:text-rose-600"
      >
        {title}
        <IconChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_SMOOTH }}
            className="overflow-hidden"
          >
            <div className="pb-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductDetailClient() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [imgIdx, setImgIdx] = useState(0);
  const [imgHovered, setImgHovered] = useState(false);
  const imgTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '' });
  const [reviewMediaFiles, setReviewMediaFiles] = useState<File[]>([]);
  const [reviewMediaPreviews, setReviewMediaPreviews] = useState<{ url: string; type: 'image' | 'video' }[]>([]);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const reviewMediaInputRef = useRef<HTMLInputElement>(null);
  const [submittingReview, setSubmittingReview] = useState(false);

  const { addItem, items: cartItems } = useCart();
  const { user } = useAuth();
  const { isWishlisted, toggle: toggleWishlist } = useWishlist();
  const router = useRouter();

  // Real-time stock from SSE — falls back to product.stock until product loads
  const { stock: liveStock, connected: stockLive } = useRealtimeStock(
    product?._id ?? '',
    product?.stock ?? 0
  );

  useEffect(() => {
    if (!id) return;
    Promise.all([
      axios.get(`/api/products/${id}`),
      axios.get(`/api/reviews?productId=${id}&limit=10`),
    ]).then(([pRes, rRes]) => {
      setProduct(pRes.data.product);
      setReviews(rRes.data.reviews || []);
      if (pRes.data.product?.sizes?.length) setSelectedSize(pRes.data.product.sizes[0]);
      if (pRes.data.product?.colors?.length) setSelectedColor(pRes.data.product.colors[0]);
      // Fetch related
      return axios.get(`/api/products?category=${pRes.data.product.category}&limit=6`);
    }).then((rRes) => {
      setRelated((rRes.data.products || []).filter((p: Product) => p._id !== id).slice(0, 5));
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  // Real-time review polling every 30s
  useEffect(() => {
    if (!id) return;
    const interval = setInterval(async () => {
      try {
        const r = await axios.get(`/api/reviews?productId=${id}&limit=20`);
        setReviews(r.data.reviews || []);
      } catch {
        // silent — stale reviews are fine
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [id]);

  // Auto-slide main image every 2s, pause on hover
  useEffect(() => {
    if (!product || product.images.length <= 1 || imgHovered) {
      if (imgTimerRef.current) clearInterval(imgTimerRef.current);
      return;
    }
    imgTimerRef.current = setInterval(() => {
      setImgIdx((prev) => (prev + 1) % product.images.length);
    }, 2000);
    return () => { if (imgTimerRef.current) clearInterval(imgTimerRef.current); };
  }, [product, imgHovered]);

  const inCart = product ? cartItems.some((i) => i.productId === product._id) : false;
  const wishlisted = product ? isWishlisted(product._id) : false;

  const handleAddToCart = () => {
    if (!product) return;
    if (liveStock <= 0) { toast.error('This product is currently out of stock'); return; }
    if (product.sizes?.length && !selectedSize) { toast.error('Please select a size'); return; }
    addItem({
      productId: product._id,
      name: product.name,
      price: product.discountPrice || product.price,
      image: product.images[0],
      quantity,
      size: selectedSize,
      color: selectedColor,
      stock: liveStock,
      gstEnabled: product.gstEnabled ?? true,
    });
    toast.success('Added to bag');
  };

  const handleBuyNow = () => {
    if (!product) return;
    if (liveStock <= 0) { toast.error('This product is currently out of stock'); return; }
    if (product.sizes?.length && !selectedSize) { toast.error('Please select a size'); return; }
    addItem({
      productId: product._id,
      name: product.name,
      price: product.discountPrice || product.price,
      image: product.images[0],
      quantity,
      size: selectedSize,
      color: selectedColor,
      stock: liveStock,
      gstEnabled: product.gstEnabled ?? true,
    });
    router.push('/checkout');
  };

  const handleToggleWishlist = () => {
    if (!product) return;
    toggleWishlist({
      productId: product._id,
      name: product.name,
      price: product.price,
      discountPrice: product.discountPrice,
      image: product.images[0],
      category: product.category,
    });
    toast.success(wishlisted ? 'Removed from favourites' : 'Saved to favourites ♥');
  };

  const handleReviewMediaPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files || []);
    if (!picked.length) return;
    const combined = [...reviewMediaFiles, ...picked].slice(0, 5);
    setReviewMediaFiles(combined);
    const previews = combined.map((f) => ({
      url: URL.createObjectURL(f),
      type: (f.type.startsWith('video/') ? 'video' : 'image') as 'image' | 'video',
    }));
    setReviewMediaPreviews(previews);
    if (reviewMediaInputRef.current) reviewMediaInputRef.current.value = '';
  };

  const removeReviewMedia = (idx: number) => {
    const files = reviewMediaFiles.filter((_, i) => i !== idx);
    setReviewMediaFiles(files);
    setReviewMediaPreviews(files.map((f) => ({
      url: URL.createObjectURL(f),
      type: (f.type.startsWith('video/') ? 'video' : 'image') as 'image' | 'video',
    })));
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to review'); return; }
    setSubmittingReview(true);
    try {
      // Upload media files first
      let uploadedImages: string[] = [];
      let uploadedVideos: string[] = [];
      if (reviewMediaFiles.length > 0) {
        setUploadingMedia(true);
        const results = await Promise.all(
          reviewMediaFiles.map(async (file) => {
            const fd = new FormData();
            fd.append('file', file);
            const res = await axios.post('/api/upload/review-media', fd);
            return res.data as { url: string; type: 'image' | 'video' };
          })
        );
        uploadedImages = results.filter((r) => r.type === 'image').map((r) => r.url);
        uploadedVideos = results.filter((r) => r.type === 'video').map((r) => r.url);
        setUploadingMedia(false);
      }
      await axios.post('/api/reviews', {
        productId: id,
        ...reviewForm,
        images: uploadedImages,
        videos: uploadedVideos,
      });
      toast.success('Review submitted!');
      const r = await axios.get(`/api/reviews?productId=${id}&limit=20`);
      setReviews(r.data.reviews || []);
      setReviewForm({ rating: 5, title: '', comment: '' });
      setReviewMediaFiles([]);
      setReviewMediaPreviews([]);
    } catch (err: unknown) {
      const msg = axios.isAxiosError(err) ? err.response?.data?.error : 'Failed to submit';
      toast.error(msg || 'Failed to submit');
      setUploadingMedia(false);
    } finally {
      setSubmittingReview(false);
    }
  };


  if (loading) return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 py-12 sm:px-8 lg:grid-cols-2">
      <div className="skeleton aspect-[4/5] rounded-3xl" />
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => <div key={i} className="skeleton h-6 rounded-xl" />)}
      </div>
    </div>
  );

  if (!product) return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="text-center">
        <h2 className="font-serif text-2xl text-ink">We couldn&apos;t find that product</h2>
        <p className="mt-2 text-sm text-ink/60">It may have sold out or been removed.</p>
        <Link href="/products" className="mt-5 inline-block rounded-full bg-rose-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-rose-600">Browse products</Link>
      </div>
    </div>
  );

  const discount = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;
  const imgCount = product.images.length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-ink/55">
        <Link href="/" className="hover:text-rose-600">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/products?category=${product.category}`} className="capitalize hover:text-rose-600">{product.category}</Link>
        <span aria-hidden="true">/</span>
        <span className="max-w-[180px] truncate text-ink/80">{product.name}</span>
      </nav>

      <div className="mb-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        {/* Gallery */}
        <motion.div
          className="flex gap-3"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: EASE_SMOOTH }}
        >
          {imgCount > 1 && (
            <div className="hidden w-20 shrink-0 flex-col gap-3 sm:flex">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`View image ${i + 1}`}
                  aria-current={imgIdx === i}
                  onClick={() => setImgIdx(i)}
                  className={`aspect-[4/5] overflow-hidden rounded-xl border-2 transition-colors ${imgIdx === i ? 'border-rose-500' : 'border-transparent opacity-80 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-1 flex-col gap-3">
            <div
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-rose-50"
              onMouseEnter={() => setImgHovered(true)}
              onMouseLeave={() => setImgHovered(false)}
            >
              {product.images.map((src, i) => (
                <img
                  key={src + i}
                  src={src}
                  alt={i === imgIdx ? product.name : ''}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${i === imgIdx ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}

              <button
                type="button"
                onClick={handleToggleWishlist}
                aria-label={wishlisted ? 'Remove from favourites' : 'Save to favourites'}
                aria-pressed={wishlisted}
                className="group absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 shadow-md transition-transform active:scale-90"
              >
                <motion.span key={String(wishlisted)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: 'spring', duration: 0.35, bounce: 0.3 }}>
                  <IconHeart filled={wishlisted} className={`h-5 w-5 ${wishlisted ? 'text-rose-500' : 'text-ink/70'}`} />
                </motion.span>
              </button>

              {imgCount > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => setImgIdx((i) => (i - 1 + imgCount) % imgCount)}
                    className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-ink opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100"
                  >
                    <IconArrowLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setImgIdx((i) => (i + 1) % imgCount)}
                    className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-ink opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100"
                  >
                    <IconArrowRight className="h-5 w-5" />
                  </button>
                  <div className="pointer-events-none absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
                    {product.images.map((_, i) => (
                      <span key={i} className={`h-1.5 rounded-full bg-white transition-[width,opacity] duration-300 ${i === imgIdx ? 'w-5' : 'w-1.5 opacity-60'}`} />
                    ))}
                  </div>
                </>
              )}
            </div>

            {imgCount > 1 && (
              <div className="hide-scrollbar flex gap-2 overflow-x-auto pb-1 sm:hidden">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`View image ${i + 1}`}
                    onClick={() => setImgIdx(i)}
                    className={`h-16 w-14 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${imgIdx === i ? 'border-rose-500' : 'border-transparent'}`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Info */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
        >
          {[
            <h1 key="t" className="font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">{product.name}</h1>,

            <div key="r" className="mt-3 flex items-center gap-2">
              <div className="flex gap-0.5" aria-label={`Rated ${product.rating} out of 5`}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <IconStar key={s} filled className={`h-4 w-4 ${s <= Math.round(product.rating) ? 'text-amber-400' : 'text-rose-100'}`} />
                ))}
              </div>
              <span className="text-sm font-medium text-ink/80">{product.rating}</span>
              <span className="text-sm text-ink/50">({product.reviewCount} reviews)</span>
            </div>,

            <div key="p" className="mt-5 flex flex-wrap items-center gap-3">
              <span className="text-3xl font-bold text-rose-800">₹{(product.discountPrice || product.price).toLocaleString('en-IN')}</span>
              {product.discountPrice ? (
                <>
                  <span className="text-lg text-ink/40 line-through">₹{product.price.toLocaleString('en-IN')}</span>
                  <span className="rounded-full bg-rose-500 px-2.5 py-0.5 text-xs font-semibold text-white">-{discount}% OFF</span>
                </>
              ) : null}
            </div>,

            product.description ? (
              <p key="d" className="mt-4 line-clamp-3 max-w-prose text-[15px] leading-relaxed text-ink/70">{product.description}</p>
            ) : null,

            product.colors && product.colors.length > 0 ? (
              <div key="c" className="mt-6">
                <p className="mb-2 text-sm font-semibold text-ink">Color: <span className="font-normal text-ink/60">{selectedColor}</span></p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      aria-pressed={selectedColor === color}
                      onClick={() => setSelectedColor(color)}
                      className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${selectedColor === color ? 'border-rose-500 bg-rose-50 font-medium text-rose-700' : 'border-rose-100 text-ink/70 hover:border-rose-300'}`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            ) : null,

            product.sizes && product.sizes.length > 0 ? (
              <div key="s" className="mt-5">
                <p className="mb-2 text-sm font-semibold text-ink">Size: <span className="font-normal text-ink/60">{selectedSize}</span></p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={selectedSize === size}
                      onClick={() => setSelectedSize(size)}
                      className={`h-10 min-w-11 rounded-lg border px-3 text-sm font-medium transition-colors ${selectedSize === size ? 'border-rose-500 bg-rose-50 text-rose-700' : 'border-rose-100 text-ink/70 hover:border-rose-300'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            ) : null,

            <div key="a" className="mt-7 flex gap-3">
              <div className="flex items-center rounded-full border border-rose-200 bg-white">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 text-lg text-ink/70 hover:text-rose-600">−</button>
                <motion.span key={quantity} initial={{ opacity: 0.4, y: -4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.15 }} className="min-w-8 text-center font-semibold text-ink" aria-live="polite">
                  {quantity}
                </motion.span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(Math.min(liveStock, quantity + 1))} className="px-4 py-3 text-lg text-ink/70 hover:text-rose-600">+</button>
              </div>
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={liveStock === 0}
                className={`group flex flex-1 items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-white shadow-md transition-[background-color,transform] duration-150 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 ${inCart ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-500 shadow-rose-500/25 hover:bg-rose-600'}`}
              >
                {inCart ? <><IconCheck className="h-5 w-5" /> Added to cart</> : <><IconBag className="h-5 w-5" /> Add to Cart</>}
              </button>
            </div>,

            <button
              key="b"
              type="button"
              onClick={handleBuyNow}
              disabled={liveStock === 0}
              className="group mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-ink/20 py-3.5 text-sm font-semibold text-ink transition-[border-color,color,transform] duration-150 hover:border-rose-400 hover:text-rose-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <IconBagFast className="h-5 w-5" /> Buy Now
            </button>,

            <div key="w" className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <button type="button" onClick={handleToggleWishlist} className="group inline-flex items-center gap-1.5 text-sm font-medium text-rose-600 hover:text-rose-700">
                <IconHeart filled={wishlisted} className="h-4 w-4" />
                {wishlisted ? 'Saved to wishlist' : 'Add to Wishlist'}
              </button>
              <span className={`flex items-center gap-1.5 text-sm font-medium ${liveStock > 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                <span className={`inline-block h-1.5 w-1.5 rounded-full ${liveStock > 0 ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                {liveStock > 0 ? <>{liveStock} in stock{stockLive && <span className="text-xs font-normal text-ink/40"> · live</span>}</> : 'Out of stock'}
              </span>
            </div>,

            liveStock === 0 ? (
              <div key="o" className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4">
                <p className="text-sm font-semibold text-red-700">Currently out of stock</p>
                <p className="mt-0.5 text-xs text-red-600">This product is unavailable right now. Check back soon.</p>
              </div>
            ) : null,

            <div key="acc" className="mt-6 border-t border-rose-100">
              <Accordion title="Product Details" defaultOpen>
                <p className="whitespace-pre-line text-sm leading-relaxed text-ink/70">{product.description || 'Details coming soon.'}</p>
                {product.tags && product.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700">#{tag}</span>
                    ))}
                  </div>
                )}
              </Accordion>
              <Accordion title="Shipping & Returns">
                <ul className="space-y-2 text-sm leading-relaxed text-ink/70">
                  <li>Free shipping on orders above ₹999.</li>
                  <li>We don&apos;t accept returns or exchanges. If an item arrives damaged, send us an unboxing video on WhatsApp or email and we&apos;ll sort it out.</li>
                </ul>
                <Link href="/shipping" className="mt-3 inline-block text-sm font-semibold text-rose-600 underline-offset-4 hover:underline">Read the full shipping policy</Link>
              </Accordion>
              <Accordion title={`Customer Reviews (${product.reviewCount})`}>
                <form onSubmit={handleSubmitReview} className="mb-6 space-y-3 rounded-2xl bg-rose-50 p-4">
                  <p className="text-sm font-semibold text-ink">Write a review</p>
                  <div className="flex gap-1" role="radiogroup" aria-label="Your rating">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button key={s} type="button" role="radio" aria-checked={reviewForm.rating === s} aria-label={`${s} star${s > 1 ? 's' : ''}`} onClick={() => setReviewForm({ ...reviewForm, rating: s })}>
                        <IconStar filled={s <= reviewForm.rating} className={`h-6 w-6 transition-[color,transform] duration-150 hover:scale-110 ${s <= reviewForm.rating ? 'text-amber-400' : 'text-ink/25'}`} />
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    placeholder="Review title"
                    aria-label="Review title"
                    value={reviewForm.title}
                    onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                    className="w-full rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm focus:border-rose-400 focus:outline-none"
                  />
                  <textarea
                    placeholder="Share your experience..."
                    aria-label="Your review"
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                    rows={3}
                    required
                    className="w-full resize-none rounded-xl border border-rose-200 bg-white px-4 py-2.5 text-sm focus:border-rose-400 focus:outline-none"
                  />
                  {reviewMediaPreviews.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {reviewMediaPreviews.map((m, i) => (
                        <div key={i} className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-rose-200 bg-white">
                          {m.type === 'image' ? <img src={m.url} alt="" className="h-full w-full object-cover" /> : <video src={m.url} className="h-full w-full object-cover" muted />}
                          <button
                            type="button"
                            aria-label="Remove attachment"
                            onClick={() => removeReviewMedia(i)}
                            className="absolute right-0.5 top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white"
                          >×</button>
                        </div>
                      ))}
                    </div>
                  )}
                  <input
                    ref={reviewMediaInputRef}
                    type="file"
                    accept="image/*,video/*"
                    multiple
                    className="hidden"
                    aria-label="Add photos or videos to review"
                    onChange={handleReviewMediaPick}
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    {reviewMediaFiles.length < 5 && (
                      <button
                        type="button"
                        onClick={() => reviewMediaInputRef.current?.click()}
                        disabled={!user}
                        className="rounded-xl border border-dashed border-rose-300 px-4 py-2 text-sm font-medium text-rose-700 hover:bg-white disabled:opacity-40"
                      >
                        {reviewMediaFiles.length === 0 ? 'Add photos/videos' : `Add more (${reviewMediaFiles.length}/5)`}
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={submittingReview || uploadingMedia || !user}
                      className="rounded-full bg-rose-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-rose-600 disabled:opacity-50"
                    >
                      {uploadingMedia ? 'Uploading…' : submittingReview ? 'Submitting…' : user ? 'Submit review' : 'Sign in to review'}
                    </button>
                  </div>
                </form>

                <div className="space-y-4">
                  {reviews.length === 0 ? (
                    <p className="py-4 text-center text-sm text-ink/50">No reviews yet. Be the first to share yours.</p>
                  ) : reviews.map((r) => (
                    <div key={r._id} className="rounded-2xl border border-rose-100 bg-white p-4">
                      <div className="mb-2 flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          {r.userAvatar ? (
                            <img src={r.userAvatar} alt="" className="h-9 w-9 rounded-full object-cover" />
                          ) : (
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-100 text-sm font-bold text-rose-700">{r.userName.charAt(0).toUpperCase()}</div>
                          )}
                          <div>
                            <p className="text-sm font-semibold text-ink">{r.userName}</p>
                            <p className="text-xs text-ink/45">{new Date(r.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                          </div>
                        </div>
                        {r.isVerifiedPurchase && <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">Verified</span>}
                      </div>
                      <div className="mb-1.5 flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => <IconStar key={s} filled className={`h-3.5 w-3.5 ${s <= r.rating ? 'text-amber-400' : 'text-rose-100'}`} />)}
                      </div>
                      {r.title && <p className="mb-1 text-sm font-semibold text-ink">{r.title}</p>}
                      <p className="text-sm leading-relaxed text-ink/70">{r.comment}</p>
                      {r.images && r.images.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {r.images.map((img, i) => (
                            <a key={i} href={img} target="_blank" rel="noopener noreferrer">
                              <img src={img} alt={`Review photo ${i + 1}`} className="h-16 w-16 rounded-xl border border-rose-100 object-cover" />
                            </a>
                          ))}
                        </div>
                      )}
                      {r.videos && r.videos.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {r.videos.map((vid, i) => (
                            <video key={i} src={vid} controls className="max-h-[180px] w-48 max-w-full rounded-xl border border-rose-100" />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Accordion>
            </div>,
          ].map((node, i) => node && (
            <motion.div key={i} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_SMOOTH } } }}>
              {node}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Trust strip */}
      <ul className="mb-14 grid grid-cols-3 divide-x divide-rose-200/70 rounded-2xl border border-rose-100 bg-white py-4">
        {[
          { icon: IconParcel, title: 'Free Shipping', sub: 'On orders above ₹999' },
          { icon: IconPetalLock, title: 'Secure Payments', sub: 'Razorpay protected' },
          { icon: IconHeartChat, title: 'Easy Support', sub: "We're here to help" },
        ].map(({ icon: Icon, title, sub }) => (
          <li key={title} className="group flex cursor-default flex-col items-center justify-center gap-1.5 px-2 text-center sm:flex-row sm:gap-3 sm:text-left">
            <Icon draw className="h-7 w-7 shrink-0 text-rose-500" />
            <span className="leading-tight">
              <span className="block text-[13px] font-semibold text-ink">{title}</span>
              <span className="hidden text-[11px] text-ink/60 sm:block">{sub}</span>
            </span>
          </li>
        ))}
      </ul>

      {related.length > 0 && (
        <section aria-label="You may also like">
          <SectionTitle>You May Also Like</SectionTitle>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {related.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
