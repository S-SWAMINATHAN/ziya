'use client';
import { motion, type Variants } from 'framer-motion';
import { EASE_SMOOTH } from '@/lib/easing';

type Props = {
  text: string;
  className?: string;
  /** Split into characters (display headlines) or words (longer titles). */
  by?: 'char' | 'word';
  delay?: number;
  stagger?: number;
  /** Play when scrolled into view instead of on mount. */
  inView?: boolean;
  /** 'luxe': letters converge from a wide set, centre-out, sharpening from blur; each lifts under the pointer. */
  variant?: 'mask' | 'luxe';
};

/*
 * Editorial headline reveal: each glyph rises out of its own mask with a slight
 * tilt that settles, like type set by hand. Transform only, so it stays smooth;
 * MotionConfig reducedMotion="user" shows the text in place.
 */
export default function KineticText({ text, className = '', by = 'char', delay = 0, stagger, inView = false, variant = 'mask' }: Props) {
  if (variant === 'luxe') return <LuxeText text={text} className={className} delay={delay} stagger={stagger} />;
  const step = stagger ?? (by === 'char' ? 0.032 : 0.075);
  const glyph: Variants = {
    hidden: { y: '115%', rotate: by === 'char' ? 7 : 4 },
    show: (i: number) => ({
      y: '0%',
      rotate: 0,
      transition: { duration: by === 'char' ? 0.95 : 1, ease: EASE_SMOOTH, delay: delay + i * step },
    }),
  };

  let i = 0;
  const words = text.split(' ');
  const play = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-40px' } }
    : { initial: 'hidden', animate: 'show' };

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden="true" {...play}>
        {words.map((word, w) => (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {(by === 'char' ? [...word] : [word]).map((part, c) => (
                <span key={c} className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
                  <motion.span className="inline-block origin-[0%_100%]" variants={glyph} custom={i++}>
                    {part}
                  </motion.span>
                </span>
              ))}
            </span>
            {w < words.length - 1 && ' '}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/** Small-caps label that unveils from its centre outward. */
export function UnveilText({ children, className = '', delay = 0, inView = false }: { children: React.ReactNode; className?: string; delay?: number; inView?: boolean }) {
  const play = inView
    ? { whileInView: { clipPath: 'inset(0 0% 0 0%)', opacity: 1 }, viewport: { once: true } }
    : { animate: { clipPath: 'inset(0 0% 0 0%)', opacity: 1 } };
  return (
    <motion.span
      className={`inline-block ${className}`}
      initial={{ clipPath: 'inset(0 50% 0 50%)', opacity: 0 }}
      {...play}
      transition={{ duration: 1.1, ease: EASE_SMOOTH, delay }}
    >
      {children}
    </motion.span>
  );
}

function LuxeText({ text, className, delay, stagger = 0.045 }: { text: string; className: string; delay: number; stagger?: number }) {
  const mid = (text.replace(/ /g, '').length - 1) / 2;
  let n = 0;
  const glyph: Variants = {
    hidden: (i: number) => ({ opacity: 0, x: `${(i - mid) * 0.09}em`, y: '0.18em', filter: 'blur(12px)' }),
    show: (i: number) => ({
      opacity: 1,
      x: '0em',
      y: '0em',
      filter: 'blur(0px)',
      transition: { duration: 1.5, ease: EASE_SMOOTH, delay: delay + Math.abs(i - mid) * stagger },
    }),
  };
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden="true" initial="hidden" animate="show">
        {text.split(' ').map((word, w, words) => (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {[...word].map((ch) => {
                const i = n++;
                return (
                  <span key={i} className="kinetic-lift inline-block">
                    <motion.span className="inline-block" variants={glyph} custom={i}>{ch}</motion.span>
                  </span>
                );
              })}
            </span>
            {w < words.length - 1 && ' '}
          </span>
        ))}
      </motion.span>
    </span>
  );
}
