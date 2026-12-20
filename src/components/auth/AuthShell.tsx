'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_SMOOTH } from '@/lib/easing';
import { BlossomBranch, FallingPetals } from '@/components/Blossoms';
import KineticText, { UnveilText } from '@/components/ui/KineticText';
import { IconHanger, IconTag, IconParcel, IconPetalLock, IconEye, IconEyeOff, IconArrowRight } from '@/components/icons/ZiyaIcons';

const PERKS = [
  { Icon: IconHanger, text: 'Early access to new collections' },
  { Icon: IconTag, text: 'Member-only offers and coupons' },
  { Icon: IconParcel, text: 'Track every order in one place' },
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE_SMOOTH, delay },
});

/** Split auth layout: photo panel with the brand promise, blush form side. */
export default function AuthShell({
  title,
  sub,
  panelTitle,
  panelLead,
  children,
  footer,
}: {
  title: string;
  sub: string;
  panelTitle: [string, string];
  panelLead: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100dvh-6rem)]">
      {/* Photo panel */}
      <div className="relative hidden w-[44%] overflow-hidden bg-berry lg:block">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: EASE_SMOOTH }}
        >
          <Image src="/homepage-image.jpg" alt="" fill priority sizes="44vw" className="object-cover object-[30%_25%]" />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(67,9,31,0.1)_0%,rgba(67,9,31,0.35)_40%,rgba(67,9,31,0.92)_100%)]" />

        <div className="relative flex h-full flex-col justify-end p-10 xl:p-12">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-rose-200">
            <UnveilText delay={0.2}>ZiyaKart members</UnveilText>
          </p>
          <h2 className="font-serif text-4xl font-semibold leading-[1.1] text-white xl:text-5xl">
            <KineticText text={panelTitle[0]} className="block" delay={0.35} />
            <KineticText text={panelTitle[1]} className="block text-rose-200" delay={0.6} />
          </h2>
          <motion.p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75" {...rise(1)}>
            {panelLead}
          </motion.p>
          <ul className="mt-7 space-y-3">
            {PERKS.map(({ Icon, text }, i) => (
              <motion.li key={text} className="group flex items-center gap-3 text-sm text-white/85" {...rise(1.1 + i * 0.1)}>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-rose-100 backdrop-blur transition-colors duration-200 group-hover:bg-white/20">
                  <Icon draw className="h-[18px] w-[18px]" />
                </span>
                {text}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* Form side */}
      <div className="relative flex flex-1 items-start justify-center overflow-hidden bg-[linear-gradient(160deg,#fff7f9,#fdeef2_60%,#f9dfe7)] px-5 pb-28 pt-10 sm:px-10 lg:items-center lg:py-14">
        <BlossomBranch className="absolute -right-8 -top-8 w-40 -scale-x-100 opacity-80 sm:w-52" />
        <FallingPetals />
        <div className="relative w-full max-w-[420px]">
          <motion.span
            className="group mb-4 inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white/80 px-3 py-1 text-[11px] font-semibold text-rose-700"
            {...rise(0)}
          >
            <IconPetalLock className="h-3.5 w-3.5" />
            Secure, encrypted sign-in
          </motion.span>
          <h1 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
            <KineticText text={title} delay={0.08} />
          </h1>
          <motion.p className="mt-1.5 text-sm text-ink/60" {...rise(0.35)}>{sub}</motion.p>

          <motion.div
            className="mt-7 rounded-3xl border border-rose-100 bg-white/95 p-6 shadow-[0_24px_60px_-30px_rgba(132,32,71,0.4)] backdrop-blur sm:p-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_SMOOTH, delay: 0.25 }}
          >
            {children}
          </motion.div>

          <motion.div className="mt-6 space-y-3 text-center" {...rise(0.6)}>{footer}</motion.div>
        </div>
      </div>
    </div>
  );
}

/** Floating-label field: the label lifts, the icon reacts, and an underline draws out from the centre on focus. */
export function AuthField({
  id,
  label,
  icon: Icon,
  type = 'text',
  value,
  onChange,
  autoComplete,
  required = true,
  suffix,
  invalid,
  delay = 0,
}: {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  required?: boolean;
  suffix?: React.ReactNode;
  invalid?: boolean;
  delay?: number;
}) {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;
  return (
    <motion.div {...rise(0.35 + delay)}>
      <div
        className={`zi-focus relative flex items-center overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-200 ${
          invalid
            ? 'border-red-300'
            : focused
              ? 'border-rose-400 shadow-[0_0_0_4px_rgba(214,56,111,0.1)]'
              : 'border-rose-100 hover:border-rose-200'
        }`}
      >
        <span className={`absolute left-4 flex transition-colors duration-200 ${lifted ? 'text-rose-500' : 'text-ink/35'}`}>
          <Icon className="h-[18px] w-[18px]" />
        </span>
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          required={required}
          aria-invalid={invalid || undefined}
          autoComplete={autoComplete}
          className="peer w-full bg-transparent pb-2 pl-12 pr-12 pt-6 text-sm text-ink focus:outline-none"
        />
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-12 top-1/2 origin-left text-[13px] font-medium transition-[transform,color] duration-200 ease-smooth ${
            lifted ? '-translate-y-[118%] scale-[0.78] text-rose-600' : '-translate-y-1/2 text-ink/45'
          }`}
        >
          {label}
        </label>
        {suffix && <div className="absolute right-3">{suffix}</div>}
        <span
          className={`absolute inset-x-0 bottom-0 h-0.5 origin-center bg-rose-500 transition-transform duration-300 ease-smooth ${focused ? 'scale-x-100' : 'scale-x-0'}`}
          aria-hidden="true"
        />
      </div>
    </motion.div>
  );
}

/** Show/hide password toggle with a crossfading eye. */
export function RevealToggle({ shown, onToggle }: { shown: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={shown ? 'Hide password' : 'Show password'}
      aria-pressed={shown}
      className="group flex h-8 w-8 items-center justify-center rounded-full text-ink/40 transition-colors hover:bg-rose-50 hover:text-rose-600"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={shown ? 'off' : 'on'}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.15 }}
          className="flex"
        >
          {shown ? <IconEyeOff className="h-[18px] w-[18px]" /> : <IconEye className="h-[18px] w-[18px]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/** Primary submit with a loading state that keeps the button's width. */
export function AuthSubmit({ loading, label, busyLabel, disabled }: { loading: boolean; label: string; busyLabel: string; disabled?: boolean }) {
  return (
    <motion.button
      type="submit"
      disabled={loading || disabled}
      className="group relative mt-2 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-rose-500 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition-[background-color,transform] duration-150 hover:bg-rose-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
      {...rise(0.6)}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={loading ? 'busy' : 'idle'}
          className="flex items-center gap-2"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18 }}
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              {busyLabel}
            </>
          ) : (
            <>
              {label}
              <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </>
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

export const authLegal = (verb: string) => (
  <p className="text-xs text-ink/50">
    By {verb}, you agree to our{' '}
    <Link href="/terms" className="text-rose-600 hover:underline">Terms</Link> and{' '}
    <Link href="/privacy" className="text-rose-600 hover:underline">Privacy Policy</Link>.
  </p>
);
