import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Quote, Star } from 'lucide-react';
import {
  BABONS_CAFE_INFO,
  CAFE_PRODUCTS,
  CafeProduct,
  PATRON_NOTES,
} from '../data/cafeData';
import { formatInr, stepReviewIndex } from '../utils/cafeLogic';

interface CustomerFavoritesSectionProps {
  onSelectProduct: (product: CafeProduct) => void;
}

const ROTATION_MS = 6000;

export const CustomerFavoritesSection: React.FC<CustomerFavoritesSectionProps> = ({
  onSelectProduct,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const total = PATRON_NOTES.length;
  const activeReview = PATRON_NOTES[activeIndex];
  const matchedProduct =
    CAFE_PRODUCTS.find((item) => item.id === activeReview.favoriteProductId) ?? CAFE_PRODUCTS[0];

  useEffect(() => {
    if (isPaused || isHovered || total <= 1) {
      return;
    }
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => stepReviewIndex(prev, 1, total));
    }, ROTATION_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => stepReviewIndex(prev, -1, total));
  };

  const handleNext = () => {
    setActiveIndex((prev) => stepReviewIndex(prev, 1, total));
  };

  return (
    <section
      id="favorites"
      aria-labelledby="customer-favorites-heading"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="scroll-mt-20 px-4 sm:px-10 lg:px-14 py-10 sm:py-14 border-t border-[#1F140E]/10"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#9E5D16]">
            <span>Customer Favorites</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums text-[#5C4435]">
              <Star className="w-3.5 h-3.5 fill-[#C87A24] text-[#C87A24]" aria-hidden="true" />
              <span>{BABONS_CAFE_INFO.rating} on Ronaldsay Road</span>
            </span>
          </div>
          <h2
            id="customer-favorites-heading"
            className="font-display text-[1.95rem] sm:text-4xl font-semibold tracking-tight text-[#1F140E]"
          >
            What Regulars Come Back <span className="italic font-medium text-[#9E5D16]">Every Week</span> For
          </h2>
        </div>

        {/* Rotation Controls */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <span
            data-testid="review-counter"
            className="text-xs font-semibold text-[#6E5341] tabular-nums pr-2"
          >
            0{activeIndex + 1} / 0{total}
          </span>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={isPaused ? 'Resume review rotation' : 'Pause review rotation'}
            aria-pressed={isPaused}
            className="w-10 h-10 rounded-xl glass-parchment text-[#1F140E] hover:bg-[#F3ECE1] active:scale-95 inline-flex items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-[#C87A24]"
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous customer review"
            className="w-10 h-10 rounded-xl glass-parchment text-[#1F140E] hover:bg-[#F3ECE1] active:scale-95 inline-flex items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-[#C87A24]"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next customer review"
            className="w-10 h-10 rounded-xl bg-[#1F140E] text-[#FBF7F1] hover:bg-[#2E1D15] active:scale-95 inline-flex items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-[#C87A24]"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Rotating Editorial Testimonial Stage */}
      <div className="mt-7 sm:mt-8 rounded-[24px] sm:rounded-[28px] glass-parchment p-5 sm:p-8 lg:p-10 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeReview.id}
            initial={{ opacity: 0.25, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0.25, y: -10 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center"
          >
            {/* Left: Editorial Visitor Quote & Attribution */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3 text-xs text-[#6E5341]">
                <Quote className="w-5 h-5 text-[#C87A24] shrink-0" aria-hidden="true" />
                <span className="font-semibold text-[#1F140E] tabular-nums">
                  {activeReview.rating}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeReview.visitFrequency}</span>
              </div>

              <blockquote
                data-testid="active-review-quote"
                className="font-display text-xl sm:text-2xl lg:text-[1.75rem] leading-[1.35] font-medium text-[#1F140E]"
              >
                &ldquo;{activeReview.quote}&rdquo;
              </blockquote>

              <div className="pt-4 border-t border-[#1F140E]/10 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p
                    data-testid="active-review-author"
                    className="text-sm sm:text-base font-bold text-[#1F140E]"
                  >
                    {activeReview.name}
                  </p>
                  <p className="text-xs text-[#6E5341]">{activeReview.neighborhood}</p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-[11px] text-[#8C6D55]">Go-to order</p>
                  <p className="text-xs sm:text-sm font-semibold text-[#9E5D16]">
                    {activeReview.favoriteItem}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Linked Favorite Cafe Item Card (Clickable to Inspect Dish Notes) */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#1F140E] text-[#FBF7F1] overflow-hidden shadow-[0_18px_36px_rgba(20,13,9,0.22)]">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#2E1D15] relative">
                  <img
                    src={matchedProduct.image}
                    alt={matchedProduct.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#140D09]/70 via-transparent to-transparent"
                  />
                </div>

                <div className="p-4 sm:p-5 space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <p className="text-[11px] text-[#E6A454] font-medium">
                        {matchedProduct.category} · Visitor Pick
                      </p>
                      <h3 className="text-base font-bold text-[#FBF7F1] mt-0.5">
                        {matchedProduct.name}
                      </h3>
                    </div>
                    <span className="text-base font-bold text-[#E6A454] tabular-nums shrink-0">
                      {formatInr(matchedProduct.price)}
                    </span>
                  </div>

                  <p className="text-xs text-[#FBF7F1]/75 line-clamp-2 leading-relaxed">
                    {matchedProduct.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(matchedProduct)}
                    aria-label={`Inspect tasting notes for ${matchedProduct.name}`}
                    className="w-full h-11 rounded-xl bg-[#FBF7F1]/10 hover:bg-[#E6A454] hover:text-[#140D09] text-[#FBF7F1] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#E6A454]"
                  >
                    <span>Inspect Favorite Item</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Reviewer Quick-Select Index Bar (Scrollable on Mobile, 5-Col on Desktop) */}
        <div
          role="tablist"
          aria-label="Select a regular visitor review"
          className="mt-6 pt-5 border-t border-[#1F140E]/10 flex lg:grid lg:grid-cols-5 gap-2.5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-1 no-scrollbar"
        >
          {PATRON_NOTES.map((note, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={note.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`min-w-[175px] lg:min-w-0 snap-start shrink-0 lg:shrink text-left rounded-xl p-3 transition-all border focus-visible:outline-2 focus-visible:outline-[#C87A24] ${
                  isSelected
                    ? 'bg-[#1F140E] text-[#FBF7F1] border-[#1F140E] shadow-sm'
                    : 'bg-[#FBF7F1]/70 text-[#4B3629] border-[#1F140E]/10 hover:bg-[#F3ECE1]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className={`font-semibold truncate ${isSelected ? 'text-[#FBF7F1]' : 'text-[#1F140E]'}`}>
                    {note.name}
                  </span>
                  <span
                    className={`tabular-nums shrink-0 ${
                      isSelected ? 'text-[#E6A454]' : 'text-[#8C6D55]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <p
                  className={`mt-0.5 text-[11px] truncate ${
                    isSelected ? 'text-[#FBF7F1]/72' : 'text-[#6E5341]'
                  }`}
                >
                  {note.favoriteItem}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
