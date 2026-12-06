import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

/**
 * Authentic parchment coffee-cup ring marks and tiny organic splash specks
 * that drift subtly with scroll along the outer paper edges (never covering text).
 */
export const ScrollSpillAccents: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const upperRingY = useTransform(scrollYProgress, [0, 1], [-24, 96]);
  const lowerRingY = useTransform(scrollYProgress, [0, 1], [64, -72]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-8, 18]);

  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {/* Subtle espresso cup ring on upper-right parchment margin */}
      <motion.svg
        viewBox="0 0 220 220"
        style={{ y: upperRingY, rotate: ringRotate }}
        className="hidden xl:block absolute top-[34%] -right-16 w-48 h-48 opacity-[0.14]"
      >
        <circle
          cx="110"
          cy="110"
          r="76"
          fill="none"
          stroke="#7A421C"
          strokeWidth="5"
          strokeDasharray="24 6 62 5 44 8"
        />
        <circle cx="114" cy="108" r="81" fill="none" stroke="#8C5327" strokeWidth="1.8" opacity="0.6" />
        <circle cx="38" cy="158" r="4.5" fill="#7A421C" opacity="0.65" />
        <circle cx="28" cy="170" r="2.2" fill="#7A421C" opacity="0.7" />
      </motion.svg>

      {/* Subtle amber masala chai ring on lower-left parchment margin */}
      <motion.svg
        viewBox="0 0 220 220"
        style={{ y: lowerRingY, rotate: ringRotate }}
        className="hidden xl:block absolute top-[69%] -left-16 w-52 h-52 opacity-[0.13]"
      >
        <circle
          cx="110"
          cy="110"
          r="78"
          fill="none"
          stroke="#A55317"
          strokeWidth="5.5"
          strokeDasharray="36 7 50 5 70 6"
        />
        <circle cx="106" cy="113" r="83" fill="none" stroke="#C97B2B" strokeWidth="1.6" opacity="0.65" />
        <circle cx="182" cy="64" r="5" fill="#A55317" opacity="0.6" />
        <circle cx="192" cy="76" r="2.6" fill="#A55317" opacity="0.65" />
      </motion.svg>
    </div>
  );
};
