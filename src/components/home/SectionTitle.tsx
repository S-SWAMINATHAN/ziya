'use client';
import { motion } from 'framer-motion';
import { EASE_SMOOTH } from '@/lib/easing';
import KineticText from '@/components/ui/KineticText';

/** Centered serif heading whose side rules draw outward when it scrolls into view. */
export default function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  const rule = {
    hidden: { scaleX: 0, opacity: 0 },
    show: { scaleX: 1, opacity: 1, transition: { duration: 0.7, ease: EASE_SMOOTH, delay: 0.15 } },
  };
  return (
    <motion.div
      className="mb-6 flex items-center justify-center gap-4 sm:mb-8 sm:gap-6"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
    >
      <motion.span
        variants={rule}
        style={{ originX: 1 }}
        className="h-px w-10 bg-gradient-to-r from-transparent to-ink/25 sm:w-40"
        aria-hidden="true"
      />
      <h2 id={id} className="text-center font-serif text-2xl font-semibold leading-tight text-ink sm:text-[2rem]">
        {typeof children === 'string' ? <KineticText text={children} by="char" stagger={0.025} inView /> : children}
      </h2>
      <motion.span
        variants={rule}
        style={{ originX: 0 }}
        className="h-px w-10 bg-gradient-to-l from-transparent to-ink/25 sm:w-40"
        aria-hidden="true"
      />
    </motion.div>
  );
}
