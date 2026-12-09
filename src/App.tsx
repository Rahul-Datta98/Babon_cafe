import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
} from 'motion/react';
import { Clock, MapPin, Phone, X } from 'lucide-react';
import { BABONS_CAFE_INFO, FOOTER_GALLERY, KremMenuItem } from './data/cafeData';
import { Navbar } from './components/Navbar';
import { SiteLoaderCurtain } from './components/SiteLoaderCurtain';
import { KremHeroSection } from './components/KremHeroSection';
import { KremMenuBoardSection } from './components/KremMenuBoardSection';
import { KremStatementAboutSection } from './components/KremStatementAboutSection';
import { VisitSection } from './components/VisitSection';
import { DishModal } from './components/DishModal';

/** Rotating 8-petal flower mark matching Krem & Kanel's `.site-footer__credits:before` spinning accent */
const SpinningFooterFlower: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="w-3.5 h-3.5 text-[#FFDBC6] shrink-0 animate-footer-flower"
  >
    <path d="M12 1.5c1.4 0 2.3 2.7 2.5 5.6 2.1-2 4.6-3.2 5.6-2.2s-.2 3.5-2.2 5.6c2.9.2 5.6 1.1 5.6 2.5s-2.7 2.3-5.6 2.5c2 2.1 3.2 4.6 2.2 5.6s-3.5-.2-5.6-2.2c-.2 2.9-1.1 5.6-2.5 5.6s-2.3-2.7-2.5-5.6c-2.1 2-4.6 3.2-5.6 2.2s.2-3.5 2.2-5.6c-2.9-.2-5.6-1.1-5.6-2.5s2.7-2.3 5.6-2.5c-2-2.1-3.2-4.6-2.2-5.6s3.5.2 5.6 2.2C9.7 4.2 10.6 1.5 12 1.5Z" />
  </svg>
);

export default function App() {
  const [selectedDish, setSelectedDish] = useState<KremMenuItem | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);

  const footerRef = useRef<HTMLElement | null>(null);
  const footerInView = useInView(footerRef, { once: true, amount: 0.15 });

  useEffect(() => {
    if (!infoOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setInfoOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [infoOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F5F0] text-[#784B29] overflow-x-clip">
        {/* Brief Opening Cinnamon-Swirl Curtain Reveal (`SiteLoaderClipping`) */}
        <SiteLoaderCurtain />

        <Navbar onOpenInfoModal={() => setInfoOpen(true)} />

        <main>
          <KremHeroSection />
          <KremMenuBoardSection onSelectItem={setSelectedDish} />
          <KremStatementAboutSection />
          <VisitSection />
        </main>

        {/* Exact Krem & Kanel Chocolate Footer with Bottom-to-Top Clip-Path Photo Reveal & Spinning Flower Accents */}
        <footer
          ref={footerRef}
          data-testid="babons-footer"
          className="bg-[#784B29] text-[#F2E5BC] rounded-t-[32px] sm:rounded-t-[52px] pt-12 sm:pt-20 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:pb-14 px-4 sm:px-8 lg:px-12 overflow-hidden"
        >
          <div className="mx-auto max-w-[1320px] flex flex-col gap-8 sm:gap-14">
            {/* Giant Full-Width Buttercream Wordmark springing smoothly into view */}
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.94 }}
              animate={footerInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 26, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 190, damping: 18 }}
              className="text-center will-change-transform"
            >
              <a
                href="#top"
                className="font-display text-[3.1rem] sm:text-[6.2rem] lg:text-[8.8rem] font-black leading-[0.88] tracking-[-0.03em] text-[#F2E5BC] hover:text-[#FFDBC6] transition-colors inline-block"
              >
                Babons <span className="italic">Cafe</span>
              </a>
            </motion.div>

            {/* Exact Krem & Kanel 3-Column Square Photo Strip (3-across compact strip on mobile too) */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-6">
              {FOOTER_GALLERY.map((photo, idx) => (
                <figure
                  key={photo.alt}
                  style={{ transitionDelay: footerInView ? `${idx * 110}ms` : '0ms' }}
                  className={`kk-footer-reveal ${
                    footerInView ? 'is-open' : ''
                  } aspect-square rounded-[18px] sm:rounded-[30px] overflow-hidden bg-[#42230E] shadow-[0_16px_42px_rgba(36,17,6,0.34)] hover:-translate-y-1.5 transition-transform duration-300`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    style={{ transitionDelay: footerInView ? `${idx * 110 + 70}ms` : '0ms' }}
                    className="kk-footer-reveal-img w-full h-full object-cover will-change-transform"
                  />
                </figure>
              ))}
            </div>

            {/* Bottom Buttercream Info & Required Credits Bar with Spinning Flower Accents */}
            <div className="pt-6 sm:pt-8 border-t border-[#F2E5BC]/20 flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
              <div className="space-y-2.5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.11em]">
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-5 gap-y-2">
                  <a
                    href={BABONS_CAFE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FFDBC6] transition-colors inline-flex items-center gap-2"
                  >
                    <SpinningFooterFlower />
                    <span>{BABONS_CAFE_INFO.fullAddress}</span>
                  </a>
                  <a
                    href={BABONS_CAFE_INFO.phoneHref}
                    className="hover:text-[#FFDBC6] transition-colors tabular-nums inline-flex items-center gap-2"
                  >
                    <SpinningFooterFlower />
                    <span>{BABONS_CAFE_INFO.phoneDisplay}</span>
                  </a>
                </div>
                <p className="text-[11px] font-semibold tracking-[0.08em] text-[#F2E5BC]/74 normal-case">
                  © 2026 {BABONS_CAFE_INFO.name} · Mon–Sat 10:00 AM–2:00 PM &amp; 5:00 PM–10:00 PM ·
                  Sunday Closed
                </p>
              </div>

              {/* Required Clickable Credits: Designed by Brinta Deb + Gift from Desi Muchads below */}
              <div
                data-testid="footer-credits"
                className="flex flex-col items-start lg:items-end gap-1.5 text-xs sm:text-[13px] font-bold text-[#F2E5BC]"
              >
                <p className="inline-flex items-center gap-2">
                  <SpinningFooterFlower />
                  <span>
                    Designed by{' '}
                    <a
                      href={BABONS_CAFE_INFO.designerPortfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#FFDBC6]/70 underline-offset-4 font-extrabold text-[#FFDBC6] hover:text-white transition-colors"
                    >
                      {BABONS_CAFE_INFO.designerName}
                    </a>
                  </span>
                </p>
                <p className="text-xs text-[#F2E5BC]/88">
                  Gift from{' '}
                  <a
                    href={BABONS_CAFE_INFO.giftPartnerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#BED9EB]/70 underline-offset-4 font-extrabold text-[#BED9EB] hover:text-white transition-colors"
                  >
                    {BABONS_CAFE_INFO.giftPartnerName}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </footer>

        {/* Dish Detail Modal */}
        <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />

        {/* Hours & Info Quick Modal — Native Bottom Sheet on Mobile, Centered Card on Desktop */}
        <AnimatePresence>
          {infoOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setInfoOpen(false)}
              role="dialog"
              aria-modal="true"
              aria-labelledby="hours-info-modal-title"
              className="fixed inset-0 z-50 bg-[#42230E]/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
            >
              <motion.div
                initial={{ opacity: 0, y: 36, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 28, scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[460px] rounded-t-[28px] sm:rounded-[28px] bg-[#F6F5F0] text-[#784B29] p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8 shadow-[0_32px_80px_rgba(36,17,6,0.5)] relative"
              >
                <div
                  aria-hidden="true"
                  className="sm:hidden w-11 h-1.5 rounded-full bg-[#784B29]/20 mx-auto mb-4"
                />

                <button
                  type="button"
                  onClick={() => setInfoOpen(false)}
                  aria-label="Close hours and info"
                  className="absolute top-4 right-4 w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-[#784B29] text-[#F2E5BC] inline-flex items-center justify-center hover:bg-[#FE750C] active:scale-95 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>

                <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#9B663A]">
                  Walk-In Counter · Ramnagar
                </p>
                <h2
                  id="hours-info-modal-title"
                  className="font-display text-3xl sm:text-4xl font-black text-[#42230E] mt-1"
                >
                  Visit Babons Cafe
                </h2>

                <div className="mt-5 space-y-3.5 text-sm">
                  <div className="rounded-[18px] bg-[#BED9EB]/55 p-4 flex items-start gap-3">
                    <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#42230E]" aria-hidden="true" />
                    <p className="font-bold text-[#42230E] leading-snug">
                      {BABONS_CAFE_INFO.fullAddress}
                    </p>
                  </div>

                  <div className="rounded-[18px] bg-[#FFDBC6]/65 p-4 flex items-start gap-3">
                    <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#42230E]" aria-hidden="true" />
                    <div className="tabular-nums text-[#42230E]">
                      <p className="font-extrabold">Mon – Sat</p>
                      <p className="text-xs font-semibold mt-0.5">
                        10:00 AM – 2:00 PM · 5:00 PM – 10:00 PM
                      </p>
                      <p className="text-xs font-semibold text-[#784B29] mt-1">Sunday: Closed</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={BABONS_CAFE_INFO.phoneHref}
                    className="min-h-[48px] rounded-full bg-[#784B29] hover:bg-[#FE750C] text-[#F2E5BC] text-xs font-extrabold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors active:scale-95"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call {BABONS_CAFE_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={BABONS_CAFE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] rounded-full border-2 border-[#784B29] text-[#784B29] hover:bg-[#784B29] hover:text-[#F2E5BC] text-xs font-extrabold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors active:scale-95"
                  >
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>Open Google Maps</span>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
