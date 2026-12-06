import React from 'react';
import { motion } from 'motion/react';
import { SIGNATURE_PAIRINGS } from '../data/cafeData';
import { LiquidBrewWave } from './Decorations';

export const PairingsBand: React.FC = () => {
  return (
    <div className="relative">
      <LiquidBrewWave />
      <section
        aria-label="Signature counter pairings"
        className="bg-[#3B1F0E] text-[#FEF4E8] px-4 sm:px-10 lg:px-14 py-8 sm:py-11 relative overflow-hidden"
      >
        {/* Soft liquid amber caustic glow inside dark band */}
        <div
          aria-hidden="true"
          className="absolute -top-16 left-1/4 w-72 h-72 rounded-full bg-[#D98E32]/12 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-20 right-1/5 w-80 h-80 rounded-full bg-[#F5C17A]/10 blur-3xl pointer-events-none"
        />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 sm:pb-6 border-b border-[#FEF4E8]/12">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F5C17A]">
              Tea, Coffee &amp; Snack Rituals
            </p>
            <h2 className="font-script text-2xl sm:text-3xl text-[#FEF4E8] mt-0.5">
              Beloved Ramnagar Pairings
            </h2>
          </div>
          <p className="text-xs text-[#FEF4E8]/78 max-w-[40ch]">
            Every kettle pour at Babons Cafe has a favorite warm snack waiting beside it.
          </p>
        </div>

        {/* Swipeable horizontal snap carousel on mobile, clean 3-column grid on desktop */}
        <div className="relative z-10 mt-5 sm:mt-6 flex md:grid md:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar">
          {SIGNATURE_PAIRINGS.map((pairing, idx) => (
            <motion.div
              key={pairing.number}
              initial={{ opacity: 0.9, y: 16, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="min-w-[265px] md:min-w-0 snap-center shrink-0 md:shrink rounded-2xl bg-[#FEF4E8]/[0.07] backdrop-blur-md border border-[#FEF4E8]/14 p-5 space-y-2 hover:bg-[#FEF4E8]/[0.11] transition-colors"
            >
              <div className="flex items-center gap-2 text-xs text-[#F5C17A]">
                <span className="font-bold tabular-nums">{pairing.number}.</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#FEF4E8]/75">{pairing.timeOfDay}</span>
              </div>
              <h3 className="text-sm sm:text-[15px] font-bold text-[#FEF4E8]">
                {pairing.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#FEF4E8]/78">
                {pairing.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
      <LiquidBrewWave flip />
    </div>
  );
};
