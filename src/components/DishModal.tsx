import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Coffee, ExternalLink, X } from 'lucide-react';
import { BABONS_CAFE_INFO, CafeProduct } from '../data/cafeData';
import { formatInr } from '../utils/cafeLogic';

interface DishModalProps {
  product: CafeProduct | null;
  onClose: () => void;
}

export const DishModal: React.FC<DishModalProps> = ({ product, onClose }) => {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#140D09]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
          onClick={onClose}
        >
          <motion.div
            data-testid="dish-tasting-modal"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-[24px] bg-[#FBF7F1] text-[#1F140E] border border-[#1F140E]/15 shadow-2xl overflow-hidden"
          >
            <div className="relative aspect-[16/10] bg-[#1F140E]">
              <img
                src={product.image}
                alt={product.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close tasting notes"
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#140D09]/80 backdrop-blur-md text-[#FBF7F1] hover:bg-[#E6A454] hover:text-[#140D09] inline-flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#FBF7F1]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#9E5D16]">
                    {product.category} · {product.servingNote}
                  </p>
                  <h3
                    id="dish-modal-title"
                    className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F140E] mt-1"
                  >
                    {product.name}
                  </h3>
                </div>
                <span className="text-2xl font-bold text-[#1F140E] tabular-nums shrink-0">
                  {formatInr(product.price)}
                </span>
              </div>

              <p className="text-sm text-[#5C4435] leading-relaxed">
                {product.craftNote}
              </p>

              <div className="pt-3 border-t border-[#1F140E]/10 space-y-1.5">
                <p className="text-xs font-semibold text-[#7A5E4B]">
                  Crafted With
                </p>
                <p className="text-sm text-[#1F140E]">
                  {product.ingredients.join(' · ')}
                </p>
              </div>

              <div className="rounded-xl glass-parchment px-4 py-3 text-xs text-[#4B3629] flex items-center gap-2.5">
                <Coffee className="w-4 h-4 text-[#C87A24] shrink-0" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[#1F140E]">Counter Pairing:</strong>{' '}
                  {product.pairingSuggestion}
                </span>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={BABONS_CAFE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1F140E] hover:bg-[#140D09] text-[#FBF7F1] text-xs font-semibold transition-colors"
                >
                  <span>Taste at Babons Cafe</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#5C4435] hover:bg-[#1F140E]/8 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
