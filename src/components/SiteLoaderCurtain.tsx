import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

/**
 * Brief Krem & Kanel-style page opening curtain (`SiteLoaderClipping` + `SiteLoaderSwirl`).
 * Opens cleanly via rounded clip-path wipe; automatically bypassed when `?autostart=1` or reduced motion.
 */
export const SiteLoaderCurtain: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return true;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 520);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0% round 40px)' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[70] bg-[#784B29] flex items-center justify-center overflow-hidden pointer-events-none"
        >
          {/* Giant spinning cinnamon-swirl spiral backdrop */}
          <svg
            viewBox="0 0 600 600"
            fill="none"
            className="absolute w-[125vmax] h-[125vmax] text-[#8B5A32] opacity-85 animate-swirl-spin"
          >
            <path
              d="M300 580C145 580 20 455 20 300C20 145 145 20 300 20C455 20 580 145 580 300C580 432 473 540 340 540C218 540 120 442 120 320C120 210 210 120 320 120C415 120 492 197 492 292C492 372 428 438 348 438C280 438 224 382 224 314C224 258 270 212 326 212C372 212 408 248 408 294C408 328 380 356 346 356"
              stroke="currentColor"
              strokeWidth="32"
              strokeLinecap="round"
            />
          </svg>

          <motion.div
            initial={{ scale: 0.86, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.08, opacity: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-center px-6"
          >
            <p className="font-display text-5xl sm:text-7xl font-black text-[#F2E5BC] tracking-[-0.03em] leading-none">
              Babons <span className="italic">Cafe</span>
            </p>
            <p className="mt-3 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FFDBC6]">
              Whoops— Just way too good.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
