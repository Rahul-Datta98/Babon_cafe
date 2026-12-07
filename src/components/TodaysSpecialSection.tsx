import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Clock, Flame } from 'lucide-react';
import {
  CAFE_PRODUCTS,
  CafeProduct,
  DAILY_SPECIALS,
  SIGNATURE_PAIRINGS,
} from '../data/cafeData';
import { formatInr, getTodaysSpecial } from '../utils/cafeLogic';
import { LiquidBrewWave } from './Decorations';

interface TodaysSpecialSectionProps {
  onSelectProduct: (product: CafeProduct) => void;
}

const WEEKDAY_ORDER = [1, 2, 3, 4, 5, 6]; // Mon -> Sat

export const TodaysSpecialSection: React.FC<TodaysSpecialSectionProps> = ({
  onSelectProduct,
}) => {
  const defaultSpecial = useMemo(() => getTodaysSpecial(DAILY_SPECIALS), []);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(defaultSpecial.dayIndex);

  const activeSpecial =
    DAILY_SPECIALS.find((entry) => entry.dayIndex === selectedDayIndex) ?? defaultSpecial;

  const isActualToday = activeSpecial.dayIndex === defaultSpecial.dayIndex;
  const linkedProduct =
    CAFE_PRODUCTS.find((item) => item.id === activeSpecial.productId) ?? CAFE_PRODUCTS[0];

  return (
    <div className="relative">
      <LiquidBrewWave />
      <section
        id="special"
        aria-labelledby="todays-special-heading"
        className="scroll-mt-20 bg-[#1F140E] text-[#FBF7F1] px-4 sm:px-10 lg:px-14 py-10 sm:py-14 relative overflow-hidden"
      >
        {/* Subtle atmospheric roast lighting */}
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#C87A24]/10 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 right-1/5 w-80 h-80 rounded-full bg-[#E6A454]/8 blur-3xl pointer-events-none"
        />

        {/* Editorial Header Row + Day Switcher */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#FBF7F1]/10">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#E6A454] font-medium">
              <Flame className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Today&rsquo;s Special</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#FBF7F1]/75">
                {isActualToday ? `${activeSpecial.dayLabel} Counter Pour` : `${activeSpecial.dayLabel} Feature`}
              </span>
            </div>
            <h2
              id="todays-special-heading"
              className="font-display text-[1.95rem] sm:text-4xl font-semibold tracking-tight text-[#FBF7F1]"
            >
              Fresh Off Today&rsquo;s <span className="italic text-[#E6A454] font-medium">Kettle &amp; Oven</span>
            </h2>
          </div>

          {/* Interactive Weekday Preview Selector (Mon–Sat) */}
          <div
            role="tablist"
            aria-label="Browse daily specials by day"
            className="grid grid-cols-6 sm:inline-flex items-center gap-1 p-1 rounded-xl bg-[#FBF7F1]/[0.06] border border-[#FBF7F1]/10"
          >
            {WEEKDAY_ORDER.map((dayIdx) => {
              const entry = DAILY_SPECIALS.find((item) => item.dayIndex === dayIdx);
              if (!entry) return null;
              const isSelected = activeSpecial.dayIndex === dayIdx;
              const isTodayBtn = defaultSpecial.dayIndex === dayIdx;
              return (
                <button
                  key={dayIdx}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedDayIndex(dayIdx)}
                  className={`min-h-[38px] sm:min-h-[34px] px-2 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#E6A454] ${
                    isSelected
                      ? 'bg-[#E6A454] text-[#140D09] shadow-sm'
                      : 'text-[#FBF7F1]/75 hover:text-[#FBF7F1] hover:bg-white/[0.06]'
                  }`}
                >
                  {entry.dayLabel.slice(0, 3)}
                  {isTodayBtn && !isSelected && <span className="sr-only"> (Today)</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Today's Special Split Feature */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSpecial.dayIndex}
            initial={{ opacity: 0.35, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.35, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch"
          >
            {/* Left: Editorial Dish Photography */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-[#2E1D15] aspect-[16/10] lg:aspect-auto lg:min-h-[310px] border border-[#FBF7F1]/12 shadow-[0_18px_40px_rgba(10,5,2,0.45)] group">
              <img
                src={activeSpecial.image}
                alt={activeSpecial.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#140D09]/85 via-[#140D09]/20 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium text-[#E6A454]">
                    {isActualToday ? 'Serving Today' : `${activeSpecial.dayLabel} Highlight`}
                  </p>
                  <p className="text-sm font-semibold text-[#FBF7F1] line-clamp-1">
                    {activeSpecial.subtitle}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[10px] text-[#FBF7F1]/70">Counter Pairing</p>
                  <p
                    data-testid="todays-special-price"
                    className="text-xl sm:text-2xl font-bold text-[#E6A454] tabular-nums leading-tight"
                  >
                    {formatInr(activeSpecial.counterPrice)}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Modern Editorial Copy, What's Included, Batch Timing & Action */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-5 py-1">
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#FBF7F1]/72">
                  <span className="inline-flex items-center gap-1.5 text-[#E6A454] font-medium">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="tabular-nums">{activeSpecial.batchWindow}</span>
                  </span>
                </div>

                <h3
                  data-testid="todays-special-title"
                  className="font-display text-2xl sm:text-[1.85rem] font-semibold leading-snug text-[#FBF7F1]"
                >
                  {activeSpecial.title}
                </h3>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[#FBF7F1]/82 max-w-[58ch]">
                  {activeSpecial.description}
                </p>

                {/* Clean hairline breakdown of included counter items (zero pill boxes) */}
                <div className="pt-2 border-t border-[#FBF7F1]/10">
                  <p className="text-xs font-medium text-[#E6A454] mb-2">
                    Included on the tray
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs sm:text-[13px] text-[#FBF7F1]/90">
                    {activeSpecial.pairingItems.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-2 border-b sm:border-b-0 sm:border-r border-[#FBF7F1]/10 pb-2 sm:pb-0 sm:pr-3 last:border-none"
                      >
                        <span className="text-[#E6A454] font-semibold tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs italic text-[#FBF7F1]/70">
                  Barista note: &ldquo;{activeSpecial.baristaNote}&rdquo;
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#FBF7F1]/10">
                <p className="text-xs text-[#FBF7F1]/70">{activeSpecial.soloNote}</p>

                <button
                  type="button"
                  onClick={() => onSelectProduct(linkedProduct)}
                  className="h-11 px-5 rounded-xl bg-[#E6A454] hover:bg-[#EEB268] text-[#140D09] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FBF7F1]"
                >
                  <span>View Dish Notes</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Quiet 3-Column Ramnagar Ritual Pairings Strip */}
        <div className="relative z-10 mt-8 sm:mt-10 pt-6 sm:pt-7 border-t border-[#FBF7F1]/10">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-medium text-[#E6A454]">
              Everyday Counter Rituals
            </p>
            <span className="text-xs text-[#FBF7F1]/60 hidden sm:inline">
              Freshly paired all day on Ronaldsay Road
            </span>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-1 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar">
            {SIGNATURE_PAIRINGS.map((pairing) => (
              <div
                key={pairing.number}
                className="min-w-[260px] md:min-w-0 snap-center shrink-0 md:shrink rounded-xl bg-[#FBF7F1]/[0.04] border border-[#FBF7F1]/10 p-4 space-y-1.5 hover:bg-[#FBF7F1]/[0.07] transition-colors"
              >
                <div className="flex items-center gap-2 text-xs text-[#E6A454]">
                  <span className="font-semibold tabular-nums">{pairing.number}.</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#FBF7F1]/70">{pairing.timeOfDay}</span>
                </div>
                <h4 className="text-sm font-semibold text-[#FBF7F1]">{pairing.title}</h4>
                <p className="text-xs leading-relaxed text-[#FBF7F1]/72">{pairing.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <LiquidBrewWave flip />
    </div>
  );
};
