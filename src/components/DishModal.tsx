import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, MapPin, Phone, Sparkles, X } from 'lucide-react';
import { BABONS_CAFE_INFO, KremMenuItem } from '../data/cafeData';
import { formatInr, getItemPriceSummary } from '../utils/cafeLogic';

interface DishModalProps {
  dish: KremMenuItem | null;
  onClose: () => void;
}

export const DishModal: React.FC<DishModalProps> = ({ dish, onClose }) => {
  useEffect(() => {
    if (!dish) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [dish, onClose]);

  const isWarm = dish?.section === 'warm';

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
          className="fixed inset-0 z-50 bg-[#42230E]/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[640px] max-h-[90dvh] overflow-y-auto overscroll-contain rounded-t-[28px] sm:rounded-[30px] bg-[#F6F5F0] text-[#784B29] shadow-[0_32px_90px_rgba(36,17,6,0.5)]"
          >
            {/* Top Image + Mobile Grabber Indicator */}
            <div className="relative h-52 sm:h-72 w-full overflow-hidden bg-[#784B29]">
              <img
                src={dish.image}
                alt={dish.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#42230E]/88 via-[#42230E]/20 to-transparent" />

              {/* Mobile Bottom-Sheet Visual Handle */}
              <div
                aria-hidden="true"
                className="sm:hidden absolute top-2.5 left-1/2 -translate-x-1/2 w-11 h-1.5 rounded-full bg-[#F6F5F0]/80"
              />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close item details"
                className="absolute top-3.5 right-3.5 w-11 h-11 rounded-full bg-[#F6F5F0] text-[#784B29] inline-flex items-center justify-center shadow-lg hover:bg-[#FFDBC6] active:scale-95 transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-5 right-5 sm:bottom-5 sm:left-6 sm:right-6 flex flex-wrap items-end justify-between gap-2.5 text-[#F2E5BC]">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FFDBC6]">
                    {dish.subcategory}
                    {dish.highlight ? ` · ${dish.highlight}` : ''}
                  </p>
                  <h3
                    id="dish-modal-title"
                    className="font-display text-2xl sm:text-4xl font-black leading-tight text-[#F6F5F0] mt-0.5"
                  >
                    {dish.name}
                  </h3>
                </div>

                <span className="font-display text-2xl sm:text-3xl font-black text-[#F2E5BC] tabular-nums">
                  {getItemPriceSummary(dish)}
                </span>
              </div>
            </div>

            {/* Body with Mobile Safe-Area Bottom Padding */}
            <div className="p-5 sm:p-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-4 sm:space-y-5">
              {dish.description && (
                <p className="text-sm sm:text-base font-semibold text-[#42230E] leading-relaxed">
                  {dish.description}
                </p>
              )}

              {/* Multi-size Breakdown when applicable */}
              {dish.sizes && dish.sizes.length > 0 && (
                <div className="rounded-[20px] bg-[#BED9EB]/55 p-4 space-y-2">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#784B29]">
                    Available Sizes
                  </p>
                  <ul className="space-y-1.5">
                    {dish.sizes.map((size) => (
                      <li
                        key={size.label}
                        className="flex items-center justify-between text-sm font-bold text-[#42230E]"
                      >
                        <span>{size.label}</span>
                        <span className="tabular-nums">{formatInr(size.price)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Ingredients */}
              <div className="rounded-[20px] bg-white border border-[#784B29]/10 p-4 sm:p-5">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#9B663A]">
                  What Goes In
                </p>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {dish.ingredients.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm font-medium text-[#784B29]"
                    >
                      <Check
                        className="w-4 h-4 text-[#FE750C] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Craft & Pairing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  className={`rounded-[20px] p-4 ${
                    isWarm ? 'bg-[#FFDBC6]/65' : 'bg-[#BED9EB]/65'
                  }`}
                >
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#42230E]">
                    <Sparkles className="w-3.5 h-3.5 text-[#FE750C]" aria-hidden="true" />
                    <span>From Our Counter</span>
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#42230E]/85 leading-relaxed">
                    {dish.craftNote}
                  </p>
                </div>

                <div className="rounded-[20px] p-4 bg-[#784B29] text-[#F2E5BC]">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#FFDBC6]">
                    Pair It With
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#F2E5BC]/90 leading-relaxed">
                    {dish.pairingSuggestion}
                  </p>
                </div>
              </div>

              {/* Walk-in Counter Actions (Zero Cart / Zero Reservations — Full-Width 48px Mobile Thumb Grid) */}
              <div className="pt-3 border-t border-[#784B29]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs font-medium text-[#784B29]/75">
                  Prepared fresh to order at Road No. 3, Ramnagar.
                </p>
                <div className="grid grid-cols-2 sm:flex items-center gap-2.5">
                  <a
                    href={BABONS_CAFE_INFO.phoneHref}
                    className="min-h-[48px] sm:min-h-[44px] px-4 sm:px-5 rounded-full bg-[#784B29] hover:bg-[#FE750C] text-[#F2E5BC] text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors active:scale-95"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Call Cafe</span>
                  </a>
                  <a
                    href={BABONS_CAFE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] sm:min-h-[44px] px-4 sm:px-5 rounded-full border-2 border-[#784B29] text-[#784B29] hover:bg-[#784B29] hover:text-[#F2E5BC] text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors active:scale-95"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
