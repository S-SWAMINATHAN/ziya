'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { IconTrash, IconMinus, IconPlus, IconTag, IconArrowRight, IconArrowLeft, IconBag } from '@/components/icons/ZiyaIcons';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import ConfirmDialog from '@/components/ConfirmDialog';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, subtotal, shippingCost, total, cgst, sgst, gst, setShippingState } = useCart();
  const { user } = useAuth();
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [discount, setDiscount] = useState(0);
  const [validating, setValidating] = useState(false);
  const [showClearDialog, setShowClearDialog] = useState(false);
  const [removeTarget, setRemoveTarget] = useState<{ productId: string; size?: string } | null>(null);

  useEffect(() => {
    if (!user) return;
    fetch('/api/auth/me')
      .then((r) => r.json())
      .then((data) => {
        const addrs = data.user?.addresses || [];
        if (addrs.length > 0 && addrs[0].state) {
          setShippingState(addrs[0].state);
        }
      })
      .catch(() => {});
  }, [user, setShippingState]);

  const applyPromo = async () => {
    const code = promoCode.trim().toUpperCase();
    if (!code) return;

    setValidating(true);
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ couponCode: code }),
      });
      const data = await res.json();

      if (!data.valid) {
        toast.error(data.error || 'Invalid promo code');
        return;
      }

      let discountAmount = 0;
      if (data.type === 'percent') {
        discountAmount = Math.round(subtotal * (data.value / 100));
        toast.success(`${data.value}% discount applied`);
      } else if (data.type === 'shipping') {
        discountAmount = shippingCost;
        toast.success('Free shipping applied');
      }

      setDiscount(discountAmount);
      setAppliedPromo(code);
    } catch {
      toast.error('Could not validate coupon. Please try again.');
    } finally {
      setValidating(false);
    }
  };

  const removePromo = () => { setAppliedPromo(''); setDiscount(0); setPromoCode(''); };

  const finalTotal = total - discount;

  if (items.length === 0) {
    return (
      <motion.div
        className="min-h-[70vh] flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="text-center">
          <motion.div
            className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-rose-50"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.25, delay: 0.1 }}
          >
            <IconBag className="h-9 w-9 text-rose-500" />
          </motion.div>
          <h2 className="mb-2 font-serif text-3xl text-ink">Your cart is empty</h2>
          <p className="mb-6 text-ink/60">Find something lovely and it will wait for you here.</p>
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 rounded-full bg-rose-500 px-8 py-3 font-semibold text-white shadow-md shadow-rose-500/25 transition-colors hover:bg-rose-600"
            >
              <IconBag className="w-4 h-4" />
              Start Shopping
            </Link>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <>
    <motion.div
      className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-8"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-4xl font-semibold text-ink">Your Cart</h1>
          <p className="mt-1 text-sm text-ink/60">
            You have {items.reduce((s, i) => s + i.quantity, 0)} {items.reduce((s, i) => s + i.quantity, 0) === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        <motion.button
          onClick={() => setShowClearDialog(true)}
          className="group flex items-center gap-1.5 text-sm font-medium text-ink/50 transition-colors hover:text-red-600"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
        >
          <IconTrash className="w-4 h-4" />
          Clear all
        </motion.button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        {/* Cart items */}
        <motion.div
          className="space-y-4"
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } }}
        >
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={`${item.productId}-${item.size}`}
                variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } } }}
                exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0, transition: { duration: 0.3 } }}
                layout
                className="flex gap-4 rounded-2xl border border-rose-100 bg-white p-4 shadow-[0_6px_24px_-18px_rgba(132,32,71,0.45)]"
              >
                <Link href={`/products/${item.productId}`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-24 rounded-xl bg-rose-50 object-cover sm:h-32 sm:w-28"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <Link href={`/products/${item.productId}`} className="line-clamp-2 text-sm font-semibold text-ink transition-colors hover:text-rose-600 sm:text-base">
                      {item.name}
                    </Link>
                    {/* Remove button */}
                    <motion.button
                      onClick={() => setRemoveTarget({ productId: item.productId, size: item.size })}
                      className="group shrink-0 rounded-lg p-1.5 text-ink/30 transition-colors hover:bg-red-50 hover:text-red-500"
                      whileHover={{ scale: 1.15, rotate: 8 }}
                      whileTap={{ scale: 0.85 }}
                      title="Remove item"
                    >
                      <IconTrash className="w-4 h-4" />
                    </motion.button>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-1 mb-3">
                    {item.size && (
                      <span className="rounded-full bg-rose-50 px-2 py-0.5 text-xs text-ink/60">Size: {item.size}</span>
                    )}
                    {item.color && (
                      <span className="rounded-full bg-rose-50 px-2 py-0.5 text-xs text-ink/60">Color: {item.color}</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Quantity controls */}
                    <div className="flex items-center overflow-hidden rounded-full border border-rose-200 bg-white">
                      <motion.button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1, item.size)}
                        className="p-2 hover:bg-rose-50 text-ink/55 hover:text-rose-500 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.85 }}
                      >
                        <IconMinus className="w-3.5 h-3.5" />
                      </motion.button>
                      <motion.span
                        key={item.quantity}
                        className="min-w-[32px] px-3 text-center text-sm font-bold text-ink"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                      >
                        {item.quantity}
                      </motion.span>
                      <motion.button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1, item.size)}
                        disabled={item.quantity >= item.stock}
                        className="p-2 hover:bg-rose-50 text-ink/55 hover:text-rose-500 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                        whileHover={item.quantity < item.stock ? { scale: 1.1 } : {}}
                        whileTap={item.quantity < item.stock ? { scale: 0.85 } : {}}
                      >
                        <IconPlus className="w-3.5 h-3.5" />
                      </motion.button>
                    </div>
                    <motion.span
                      className="text-base font-bold text-rose-800"
                      key={item.price * item.quantity}
                      initial={{ scale: 0.9, opacity: 0.7 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                    >
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Order summary sidebar */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Promo */}
          <div className="rounded-2xl border border-rose-100 bg-white p-5">
            <h3 className="group mb-3 flex items-center gap-2 font-semibold text-ink">
              <IconTag className="w-4 h-4 text-rose-400" />
              Promo Code
            </h3>
            <AnimatePresence mode="wait">
              {appliedPromo ? (
                <motion.div
                  key="applied"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5"
                >
                  <span className="text-sm font-semibold text-emerald-600">{appliedPromo} applied</span>
                  <motion.button
                    onClick={removePromo}
                    className="text-xs text-red-400 hover:text-red-500 font-semibold transition-colors"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    Remove
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  key="input"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    onKeyDown={(e) => e.key === 'Enter' && applyPromo()}
                    placeholder="Enter code"
                    aria-label="Promo code"
                    className="flex-1 rounded-xl border border-rose-200 px-3 py-2.5 text-sm focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-100"
                  />
                  <motion.button
                    onClick={applyPromo}
                    disabled={validating || !promoCode.trim()}
                    className="relative overflow-hidden rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-rose-600 disabled:opacity-60"
                    whileHover={!validating ? { scale: 1.03 } : {}}
                    whileTap={!validating ? { scale: 0.95 } : {}}
                  >
                    {validating ? (
                      <motion.span
                        className="block w-4 h-4 border-2 border-white/40 border-t-white rounded-full mx-auto"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
                      />
                    ) : 'Apply'}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
            <p className="text-xs text-ink/45 mt-2">Have a newsletter coupon? Enter it here.</p>
          </div>

          {/* Summary */}
          <div className="rounded-2xl border border-rose-100 bg-white p-6 shadow-[0_10px_30px_-20px_rgba(132,32,71,0.45)] lg:sticky lg:top-28">
            <h2 className="mb-4 font-serif text-2xl text-ink">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-ink/70">
                <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              {gst > 0 && (
                <>
                  <div className="flex justify-between text-ink/55 text-xs">
                    <span>CGST</span>
                    <span>₹{cgst.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-ink/55 text-xs">
                    <span>SGST</span>
                    <span>₹{sgst.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-ink/70">
                    <span>GST</span>
                    <span>₹{gst.toLocaleString()}</span>
                  </div>
                </>
              )}
              <div className="flex justify-between text-ink/70">
                <span>Shipping</span>
                <span className={shippingCost === 0 ? 'text-emerald-500 font-semibold' : ''}>
                  {shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}
                </span>
              </div>
              {discount > 0 && (
                <motion.div
                  className="flex justify-between text-emerald-600 font-medium"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                >
                  <span>Discount ({appliedPromo})</span>
                  <span>-₹{discount}</span>
                </motion.div>
              )}
              {subtotal < 999 && (
                <p className="text-xs text-ink/45 bg-amber-50 border border-amber-100 rounded-lg p-2.5">
                  Add ₹{(999 - subtotal).toLocaleString()} more for free shipping!
                </p>
              )}
              <div className="flex justify-between border-t border-rose-100 pt-3 text-base font-bold text-ink">
                <span>Total</span>
                <motion.span
                  key={finalTotal}
                  initial={{ scale: 0.92, color: '#d6386f' }}
                  animate={{ scale: 1, color: '#231d3f' }}
                  transition={{ duration: 0.4 }}
                >
                  ₹{finalTotal.toLocaleString()}
                </motion.span>
              </div>
            </div>

            {/* Proceed to Checkout */}
            <motion.div className="mt-5" whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.975 }}>
              <Link
                href={`/checkout?promo=${appliedPromo}&discount=${discount}`}
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-rose-500 py-4 text-sm font-bold text-white shadow-md shadow-rose-500/25 transition-colors hover:bg-rose-600"
              >
                Proceed to Checkout
                <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            {/* Continue Shopping */}
            <motion.div className="mt-3" whileHover={{ x: -2 }} transition={{ type: 'spring', stiffness: 400 }}>
              <Link
                href="/products"
                className="group flex w-full items-center justify-center gap-1.5 py-2.5 text-sm font-medium text-ink/60 transition-colors hover:text-rose-600"
              >
                <IconArrowLeft className="w-3.5 h-3.5" />
                Continue Shopping
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>

    {/* Remove single item confirmation */}
    <ConfirmDialog
      open={removeTarget !== null}
      type="danger"
      title="Remove item?"
      message="This item will be removed from your cart. You can always add it back."
      confirmLabel="Remove"
      cancelLabel="Keep it"
      onConfirm={() => { if (removeTarget) { removeItem(removeTarget.productId, removeTarget.size); } setRemoveTarget(null); }}
      onCancel={() => setRemoveTarget(null)}
    />

    {/* Clear all confirmation */}
    <ConfirmDialog
      open={showClearDialog}
      type="warning"
      title="Clear entire cart?"
      message="All items will be removed. This cannot be undone."
      confirmLabel="Clear Cart"
      cancelLabel="Cancel"
      onConfirm={() => { clearCart(); setShowClearDialog(false); }}
      onCancel={() => setShowClearDialog(false)}
    />
    </>
  );
}
