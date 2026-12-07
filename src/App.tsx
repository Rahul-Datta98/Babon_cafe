import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { BABONS_CAFE_INFO, CafeProduct, MenuCategory } from './data/cafeData';
import { LiquidBrewWave, RoastedBeanCluster } from './components/Decorations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TodaysSpecialSection } from './components/TodaysSpecialSection';
import { MenuSection } from './components/MenuSection';
import { CustomerFavoritesSection } from './components/CustomerFavoritesSection';
import { GallerySection } from './components/GallerySection';
import { VisitSection } from './components/VisitSection';
import { DishModal } from './components/DishModal';
import { ScrollSpillAccents } from './components/ScrollSpillAccents';
import { MobileQuickDock } from './components/MobileQuickDock';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<CafeProduct | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const topBeanY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const bottomBeanY = useTransform(scrollYProgress, [0, 1], [0, -75]);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const handleTriggerSearch = () => {
    const menuEl = document.getElementById('menu');
    menuEl?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 350);
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#1A110C] relative overflow-x-clip pt-2.5 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:py-8 px-2 sm:px-6 lg:px-10"
    >
      {/* Non-intrusive Google Maps Platform quota notice (only triggered on quota error) */}
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm mb-3 rounded-xl max-w-[1220px] mx-auto">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Liquid amber scroll-progress bar along top viewport edge */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 h-[3px] origin-left bg-gradient-to-r from-[#C87A24] via-[#E6A454] to-[#C87A24] z-50 pointer-events-none"
      />

      {/* Scroll-parallax roasted coffee bean clusters on the outer roast frame */}
      <motion.div
        style={{ y: topBeanY }}
        className="hidden lg:block fixed top-2 right-2 opacity-40 pointer-events-none"
      >
        <RoastedBeanCluster className="w-44 h-44" />
      </motion.div>
      <motion.div
        style={{ y: bottomBeanY }}
        className="hidden lg:block fixed bottom-2 left-2 opacity-35 pointer-events-none"
      >
        <RoastedBeanCluster className="w-40 h-40 rotate-180" />
      </motion.div>

      {/* Centered Rounded Modern Linen Cafe Canvas */}
      <div className="relative z-10 mx-auto max-w-[1220px] rounded-[22px] sm:rounded-[30px] parchment-canvas border-[2px] sm:border-[5px] border-[#38271E] shadow-[0_28px_70px_rgba(10,5,2,0.65)] overflow-clip">
        <ScrollSpillAccents />

        <Navbar onTriggerSearch={handleTriggerSearch} />

        <main>
          <HeroSection onSelectProduct={setActiveProduct} />

          <TodaysSpecialSection onSelectProduct={setActiveProduct} />

          <MenuSection
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchInputRef={searchInputRef}
            onSelectProduct={setActiveProduct}
          />

          <CustomerFavoritesSection onSelectProduct={setActiveProduct} />

          <GallerySection />

          <VisitSection />
        </main>

        {/* Liquid wave edge flowing into the Footer */}
        <LiquidBrewWave />
        <footer className="px-4 sm:px-10 lg:px-14 pt-6 pb-8 bg-[#1F140E] text-[#FBF7F1]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-[#FBF7F1]/12">
            <div>
              <p className="font-display text-2xl font-semibold tracking-tight text-[#FBF7F1]">
                Babons Cafe
              </p>
              <p className="mt-1 text-xs text-[#FBF7F1]/72">
                {BABONS_CAFE_INFO.fullAddress}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 text-xs text-[#FBF7F1]/82">
              <a
                href={BABONS_CAFE_INFO.phoneHref}
                className="hover:text-[#E6A454] transition-colors tabular-nums"
              >
                {BABONS_CAFE_INFO.phoneDisplay}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={BABONS_CAFE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E6A454] transition-colors"
              >
                Google Maps Directions
              </a>
              <span aria-hidden="true">·</span>
              <span>Mon – Sat · 10 AM – 2 PM &amp; 5 PM – 10 PM</span>
            </div>
          </div>

          {/* Designer & Gift Attribution stacked cleanly in the footer */}
          <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3 text-xs text-[#FBF7F1]/72">
            <span>Tea, Coffee &amp; Snacks · Ramnagar, Agartala</span>

            <div className="flex flex-col sm:items-end gap-1.5">
              <p>
                Designed by{' '}
                <a
                  href={BABONS_CAFE_INFO.designerPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#E6A454] underline decoration-[#E6A454]/50 underline-offset-4 hover:text-[#FBF7F1] hover:decoration-[#FBF7F1] transition-colors focus-visible:outline-2 focus-visible:outline-[#E6A454] rounded"
                >
                  {BABONS_CAFE_INFO.designerName}
                </a>
              </p>
              <p>
                Gift from{' '}
                <a
                  href={BABONS_CAFE_INFO.giftPartnerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#E6A454] underline decoration-[#E6A454]/50 underline-offset-4 hover:text-[#FBF7F1] hover:decoration-[#FBF7F1] transition-colors focus-visible:outline-2 focus-visible:outline-[#E6A454] rounded"
                >
                  {BABONS_CAFE_INFO.giftPartnerName}
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile-only floating thumb navigation dock for iOS & Android */}
      <MobileQuickDock />

      {/* Frosted Glass Dish Tasting Modal */}
      <DishModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </div>
  );
}
