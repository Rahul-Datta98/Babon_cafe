import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import {
  BABONS_CAFE_INFO,
  CAFE_PRODUCTS,
  CafeProduct,
  HERO_SPECIALTIES,
  IMAGES,
  SIGNATURE_SHOWCASE_IDS,
} from '../data/cafeData';
import { formatInr } from '../utils/cafeLogic';
import {
  AromaticSteamOverlay,
  BistroAwningWatermark,
  BotanicalBranchWatermark,
  CaramelBrushUnderline,
  HeroCategoryIcon,
} from './Decorations';

interface HeroSectionProps {
  onSelectProduct: (product: CafeProduct) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectProduct }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle GPU-composited scroll parallax
  const botanicalY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const awningY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const floatingCupY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  const specialty = HERO_SPECIALTIES[activeSlide];
  const matchedProduct =
    CAFE_PRODUCTS.find((item) => item.id === specialty.menuItemId) ?? CAFE_PRODUCTS[0];

  const signatureCards = SIGNATURE_SHOWCASE_IDS.map((id) =>
    CAFE_PRODUCTS.find((item) => item.id === id)
  ).filter((item): item is CafeProduct => Boolean(item));

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev === 0 ? HERO_SPECIALTIES.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev === HERO_SPECIALTIES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      ref={heroRef}
      id="specialties"
      className="relative overflow-hidden px-4 sm:px-10 lg:px-14 pt-5 sm:pt-7 pb-7 sm:pb-10"
    >
      {/* Parallax architectural botanical & bistro awning line art */}
      <motion.div style={{ y: botanicalY }} className="absolute -top-6 -left-6 z-0 pointer-events-none">
        <BotanicalBranchWatermark className="w-36 sm:w-64 opacity-35 sm:opacity-100" />
      </motion.div>
      <motion.div style={{ y: awningY }} className="absolute -top-4 -right-6 z-0 pointer-events-none">
        <BistroAwningWatermark className="w-36 sm:w-72 opacity-30 sm:opacity-100" />
      </motion.div>

      {/* Upper Hero Editorial Split */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center pt-1 sm:pt-3">
        {/* Left Column: Modern Brand Headline & Tea/Coffee/Snacks Craft */}
        <div className="lg:col-span-6 space-y-4">
          <div className="text-[11px] sm:text-xs font-medium tracking-[0.02em] text-[#6E5341] flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{BABONS_CAFE_INFO.locality}</span>
            <span aria-hidden="true">·</span>
            <span>Ronaldsay Road, Road No. 3</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#9E5D16] font-semibold">Rated {BABONS_CAFE_INFO.rating}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={specialty.id}
              initial={{ opacity: 0.25, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.25, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <h1 className="font-display text-[2.35rem] sm:text-[3.35rem] lg:text-[3.7rem] leading-[1.04] font-semibold tracking-[-0.03em] text-[#1F140E]">
                  <span className="block">{specialty.headlineTop}</span>
                  <span className="block italic font-medium text-[#9E5D16]">
                    {specialty.headlineBottom}
                  </span>
                </h1>
                <CaramelBrushUnderline className="w-36 sm:w-48 h-3 opacity-80" />
              </div>

              <p className="text-[14px] sm:text-[15.5px] leading-relaxed text-[#5C4435] max-w-[46ch]">
                {specialty.description}
              </p>

              {/* Modern frosted architectural counter highlight card */}
              <div className="glass-parchment rounded-2xl px-4 py-3 flex flex-col sm:inline-flex sm:flex-row sm:items-baseline gap-x-4 gap-y-0.5 w-full sm:w-auto">
                <span
                  data-testid="hero-price-cue"
                  className="text-xl sm:text-2xl font-bold text-[#1F140E] tabular-nums tracking-tight"
                >
                  {specialty.priceLabel}
                </span>
                <span className="text-xs font-medium text-[#6E5341]">
                  {specialty.servingCue}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Mobile-optimized thumb-friendly CTA cluster */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
            <a
              href="#menu"
              className="h-12 sm:h-11 px-6 rounded-xl bg-[#1F140E] hover:bg-[#140D09] text-[#FBF7F1] inline-flex items-center justify-center gap-2 shadow-[0_12px_26px_rgba(20,13,9,0.24)] transition-all duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C87A24]"
            >
              <span className="font-display italic text-base leading-none text-[#E6A454]">
                Explore
              </span>
              <span className="text-sm font-semibold">Tea, Coffee &amp; Snacks</span>
            </a>

            <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 sm:gap-3">
              <a
                href="#special"
                className="h-11 px-4 sm:px-5 rounded-xl glass-parchment hover:bg-[#F3ECE1] text-[#1F140E] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1F140E]"
              >
                <span>Today&rsquo;s Special</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#9E5D16]" />
              </a>

              <a
                href={BABONS_CAFE_INFO.phoneHref}
                className="h-11 px-3 sm:px-1 rounded-xl sm:rounded-none glass-parchment sm:bg-transparent sm:border-none sm:shadow-none sm:backdrop-blur-none inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#5C4435] hover:text-[#1F140E] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#C87A24]" />
                <span>{BABONS_CAFE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Slanted Frosted Espresso Glass Showcase + 3-Tile Switcher */}
        <div className="lg:col-span-6 relative pt-2 sm:pt-4 pb-5 sm:pb-8">
          <div className="relative mx-auto max-w-[495px]">
            {/* Ambient translucent water-ripple halo behind the spotlight */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-10 left-2 w-[280px] h-[280px] rounded-full border border-[#D98E32]/30 animate-water-ripple pointer-events-none"
            />

            {/* Mobile-only interactive spotlight cup with rising steam */}
            <div className="sm:hidden relative mx-auto w-[198px] h-[198px] -mb-14 z-20">
              <AromaticSteamOverlay className="w-16 h-12 -top-8 left-1/2 -translate-x-1/2 z-30 opacity-75" />
              <button
                type="button"
                onClick={() => onSelectProduct(matchedProduct)}
                aria-label={`Inspect tasting notes for ${matchedProduct.name}`}
                className="block w-full h-full rounded-[22px] overflow-hidden bg-[#F7E8D2] shadow-[0_18px_32px_rgba(36,19,10,0.3)] ring-4 ring-[#FEF4E8] active:scale-[0.98] transition-transform"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={specialty.id}
                    src={specialty.image}
                    alt={specialty.imageAlt}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0.2, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2, scale: 1.04 }}
                    transition={{ duration: 0.28 }}
                    className="w-full h-full object-cover object-center"
                  />
                </AnimatePresence>
              </button>
            </div>

            {/* Signature slanted frosted dark espresso glass backing card */}
            <div className="espresso-slant-card glass-espresso rounded-[24px] sm:rounded-[26px] min-h-[224px] sm:min-h-[296px] pt-20 sm:pt-16 pb-12 sm:pb-14 px-5 sm:px-8 relative overflow-hidden">
              {/* Liquid caustic glass glint across the dark surface */}
              <div
                aria-hidden="true"
                className="absolute -top-12 right-6 w-48 h-48 rounded-full bg-[#D98E32]/14 blur-2xl pointer-events-none"
              />

              {/* Origin & Craft specifications */}
              <div className="relative z-10 grid grid-cols-3 gap-2 text-center sm:block sm:ml-auto sm:w-36 sm:text-right sm:space-y-3 pt-1">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-[#F5C17A]">
                    {specialty.specPrimaryLabel}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#FEF4E8]">
                    {specialty.specPrimaryValue}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-[#F5C17A]">
                    HOUSE
                  </p>
                  <p className="text-xs font-bold tracking-wide text-[#FEF4E8]">
                    {specialty.specHouseValue}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-[#F5C17A]">
                    ORIGIN
                  </p>
                  <p className="text-xs font-bold tracking-wide text-[#FEF4E8]">
                    {specialty.specOriginValue}
                  </p>
                </div>
              </div>

              {/* Carousel navigation arrows & indicator dots */}
              <div className="relative z-20 mt-6 sm:mt-8 flex items-center justify-center gap-6">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Previous house specialty"
                  className="w-10 h-10 rounded-full text-[#FEF4E8]/85 hover:text-[#F5C17A] hover:bg-white/10 active:scale-95 inline-flex items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-[#D98E32]"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2" aria-hidden="true">
                  {HERO_SPECIALTIES.map((item, idx) => (
                    <span
                      key={item.id}
                      className={`h-2 rounded-sm transition-all ${
                        activeSlide === idx ? 'w-5 bg-[#D98E32]' : 'w-2 bg-[#FEF4E8]/45'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next house specialty"
                  className="w-10 h-10 rounded-full text-[#FEF4E8]/85 hover:text-[#F5C17A] hover:bg-white/10 active:scale-95 inline-flex items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-[#D98E32]"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Desktop/Tablet Floating Editorial Spotlight Frame with Rising Steam */}
            <div className="hidden sm:block absolute -top-6 left-6 z-20 animate-float-gentle">
              <AromaticSteamOverlay className="w-20 h-14 absolute -top-10 left-1/2 -translate-x-1/2 z-30 opacity-80" />
              <button
                type="button"
                onClick={() => onSelectProduct(matchedProduct)}
                aria-label={`Inspect tasting notes for ${matchedProduct.name}`}
                className="block w-[252px] h-[252px] rounded-[26px] overflow-hidden bg-[#F7E8D2] shadow-[0_24px_44px_rgba(36,19,10,0.38)] ring-4 ring-[#FEF4E8]/90 transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-[#D98E32]"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={specialty.id}
                    src={specialty.image}
                    alt={specialty.imageAlt}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0.2, scale: 0.94, rotate: -1.5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0.2, scale: 1.05, rotate: 1.5 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full object-cover object-center"
                  />
                </AnimatePresence>
              </button>
            </div>

            {/* Overlapping Translucent Caramel Glass 3-Tile Specialty Selector */}
            <div className="relative z-20 -mt-8 sm:-mt-9 mx-auto w-fit rounded-2xl bg-[#D98E32]/95 backdrop-blur-md p-1.5 shadow-[0_14px_30px_rgba(59,31,14,0.3)] border border-[#FEF4E8]/45">
              <div
                className="flex items-center gap-1 sm:gap-1.5"
                role="tablist"
                aria-label="Switch hero cafe specialty"
              >
                {HERO_SPECIALTIES.map((item, idx) => {
                  const isActive = activeSlide === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSlide(idx)}
                      className={`min-w-[82px] sm:min-w-[92px] px-2.5 sm:px-3 py-2 rounded-xl flex flex-col items-center justify-center gap-1 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#24130A] ${
                        isActive
                          ? 'bg-[#FEF4E8] text-[#2B170C] shadow-sm font-bold'
                          : 'text-[#FEF4E8] hover:bg-white/15 font-medium'
                      }`}
                    >
                      <HeroCategoryIcon kind={item.key} active={isActive} />
                      <span className="text-xs leading-none">{item.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Hero Signature Row: Floating Coffee Splash + Swipeable Mobile / 3-Col Desktop Plinth Cards */}
      <div className="relative z-10 mt-4 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end">
        <motion.div
          style={{ y: floatingCupY }}
          className="lg:col-span-5 flex flex-col items-center lg:items-start"
        >
          <div className="w-full max-w-[230px] sm:max-w-[330px] aspect-[4/3] overflow-hidden">
            <img
              src={IMAGES.steamingCupSplash}
              alt="Porcelain cup of freshly brewed Babons Cafe coffee floating above roasted Arabica beans"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.05] [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_92%)]"
            />
          </div>
          <p className="mt-1 text-xs text-[#7D573A] text-center lg:text-left">
            Steaming tea, rich coffee &amp; crisp oven snacks — crafted fresh at Babons Cafe
          </p>
        </motion.div>

        {/* 3 Signature Dark-Espresso Plinth Cards — Horizontal Snap Carousel on Phones, 3-Col Grid on Tablet/Desktop */}
        <div className="lg:col-span-7">
          <div className="flex sm:hidden items-center justify-between mb-1 px-0.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9E601B]">
              House Favorites
            </span>
            <span className="text-[11px] text-[#7D573A]">Swipe →</span>
          </div>

          <div className="flex sm:grid sm:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pt-4 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar">
            {signatureCards.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0.9, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.06 * idx, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col items-center min-w-[210px] sm:min-w-0 snap-center shrink-0 sm:shrink"
              >
                <div className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 -mb-10 sm:-mb-11 rounded-2xl overflow-hidden bg-[#F7E8D2] shadow-[0_14px_26px_rgba(36,19,10,0.22)] ring-2 ring-[#FEF4E8] transition-transform duration-300 group-hover:scale-[1.04]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="w-full rounded-[22px] glass-espresso text-[#FEF4E8] pt-12 sm:pt-14 pb-6 px-4 text-center">
                  <p className="text-[11px] font-medium text-[#F5C17A] tracking-wide">
                    {item.category}
                  </p>
                  <h3 className="mt-0.5 text-sm font-semibold text-[#FEF4E8] line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-base font-bold text-[#F5C17A] tabular-nums">
                    {formatInr(item.price)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  aria-label={`View tasting notes for ${item.name}`}
                  className="-mt-4 z-10 w-10 h-10 sm:w-9 sm:h-9 rounded-xl sm:rounded-lg bg-[#FEF4E8] text-[#3B1F0E] border border-[#3B1F0E]/15 shadow-md hover:bg-[#D98E32] hover:text-[#24130A] active:scale-95 inline-flex items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-[#D98E32]"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
