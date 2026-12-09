import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';

interface BouncyHeadingProps {
  text: string;
  id?: string;
  className?: string;
}

/**
 * Exact clone of Krem & Kanel's `[data-text-animation="slidein-by-chars"]` with `charsMask`:
 * Observes the parent <h2> (not translated child letters) so IntersectionObserver triggers
 * reliably on every desktop and mobile scroll/jump, dropping letters out of clipped word masks
 * with deterministic randomized stagger and elastic spring bounce.
 */
export const BouncyHeading: React.FC<BouncyHeadingProps> = ({ text, id, className = '' }) => {
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const isInView = useInView(headingRef, { once: true, amount: 'some' });

  const words = text.split(' ');
  let globalIdx = 0;

  return (
    <h2 ref={headingRef} id={id} aria-label={text} className={className}>
      {words.map((word, wIdx) => (
        <span
          key={`${word}-${wIdx}`}
          aria-hidden="true"
          className="kk-word-mask whitespace-nowrap mr-[0.24em] last:mr-0"
        >
          {Array.from(word).map((char, cIdx) => {
            const pseudoRandomSlot = (globalIdx * 5 + wIdx * 3) % 8;
            const delay = wIdx * 0.06 + pseudoRandomSlot * 0.032;
            globalIdx += 1;

            return (
              <motion.span
                key={`${wIdx}-${cIdx}`}
                initial={{ y: '-115%', opacity: 0 }}
                animate={isInView ? { y: '0%', opacity: 1 } : { y: '-115%', opacity: 0 }}
                transition={{
                  y: {
                    type: 'spring',
                    stiffness: 230,
                    damping: 14,
                    mass: 0.9,
                    delay,
                  },
                  opacity: {
                    duration: 0.16,
                    delay,
                  },
                }}
                whileHover={{
                  y: -7,
                  rotate: cIdx % 2 === 0 ? -5 : 5,
                  transition: { type: 'spring', stiffness: 420, damping: 14 },
                }}
                className="inline-block will-change-transform"
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </h2>
  );
};
