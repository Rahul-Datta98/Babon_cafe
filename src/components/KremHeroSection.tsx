import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { BABONS_CAFE_INFO, HERO_OPENING_CARDS, IMAGES } from '../data/cafeData';
import { LiquidJellyWave } from './LiquidJellyWave';

export const KremHeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const jellyTrackRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress: rawHeroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Silky spring-smoothed scroll progress for physical, organic parallax depth
  const smoothHeroProgress = useSpring(rawHeroProgress, {
    stiffness: 115,
    damping: 24,
    mass: 0.45,
  });

  const { scrollYProgress: jellyProgress } = useScroll({
    target: jellyTrackRef,
    offset: ['start end', 'end center'],
  });

  // Main hero brioche image gentle zoom & lift
  const mediaScale = useTransform(smoothHeroProgress, [0, 0.75], [1, 1.09]);
  const mediaY = useTransform(smoothHeroProgress, [0, 0.75], [0, -24]);

  // Multi-depth parallax transforms for floating coffee & snack graphics (compositor-only y + rotate)
  const floatCoffeeTopLeftY = useTransform(smoothHeroProgress, [0, 0.7], [0, -96]);
  const floatCoffeeTopLeftRotate = useTransform(smoothHeroProgress, [0, 0.7], [-6.5, -1]);

  const floatSnackBottomLeftY = useTransform(smoothHeroProgress, [0, 0.7], [16, -54]);
  const floatSnackBottomLeftRotate = useTransform(smoothHeroProgress, [0, 0.7], [5.5, -1.5]);

  const floatIcedTopRightY = useTransform(smoothHeroProgress, [0, 0.7], [-8, -82]);
  const floatIcedTopRightRotate = useTransform(smoothHeroProgress, [0, 0.7], [6.5, 1.5]);

  const floatSoftServeBottomRightY = useTransform(smoothHeroProgress, [0, 0.7], [22, -46]);
  const floatSoftServeBottomRightRotate = useTransform(smoothHeroProgress, [0, 0.7], [-5.5, 1.5]);

  // Subtle mobile floating corner parallax
  const mobileFloatLeftY = useTransform(smoothHeroProgress, [0, 0.65], [0, -30]);
  const mobileFloatRightY = useTransform(smoothHeroProgress, [0, 0.65], [10, -26]);

  // Deep background subtle botanical coffee-bean stroke drift
  const bgBeanLeftY = useTransform(smoothHeroProgress, [0, 0.8], [0, -44]);
  const bgBeanRightY = useTransform(smoothHeroProgress, [0, 0.8], [0, -36]);

  return (
    <section
      ref={heroRef}
      id="top"
      aria-label="Babons Cafe Hero"
      className="relative bg-[#F6F5F0] text-[#784B29] pt-[max(5rem,calc(env(safe-area-inset-top)+4.25rem))] sm:pt-32 overflow-x-clip"
    >
      {/* Subtle Background Botanical Coffee-Bean & Steam Line Accents drifting at deep parallax */}
      <motion.svg
        aria-hidden="true"
        style={{ y: bgBeanLeftY }}
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none select-none hidden sm:block absolute top-44 left-[2%] lg:left-[3%] w-20 lg:w-24 text-[#9B663A]/15 will-change-transform"
      >
        <ellipse
          cx="60"
          cy="60"
          rx="32"
          ry="46"
          transform="rotate(-24 60 60)"
          stroke="currentColor"
          strokeWidth="3.5"
        />
        <path
          d="M44 22C56 44 64 76 76 98"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </motion.svg>

      <motion.svg
        aria-hidden="true"
        style={{ y: bgBeanRightY }}
        viewBox="0 0 120 120"
        fill="none"
        className="pointer-events-none select-none hidden sm:block absolute top-44 right-[2%] lg:right-[3%] w-20 lg:w-24 text-[#9B663A]/15 will-change-transform"
      >
        <path
          d="M42 96C34 74 52 58 44 38C40 28 46 20 52 16"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M68 98C60 76 78 60 70 40C66 30 72 22 78 18"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </motion.svg>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-8 lg:px-12 relative z-10">
        {/* Top Playful Tagline & Contact Quick Line matching Krem Kanel's breezy hero header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 210, damping: 18, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-2 text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-[#9B663A] mb-5 sm:mb-8"
        >
          <p>{BABONS_CAFE_INFO.tagline}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-y-1 sm:gap-x-3.5 text-[#784B29] text-center">
            <a
              href={BABONS_CAFE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FE750C] transition-colors inline-block py-0.5 leading-snug max-w-[34ch] sm:max-w-none"
            >
              <MapPin
                className="w-3.5 h-3.5 inline-block align-[-2px] mr-1"
                aria-hidden="true"
              />
              <span>{BABONS_CAFE_INFO.shortAddress}, Agartala</span>
            </a>
            <span aria-hidden="true" className="hidden sm:inline text-[#9B663A]/50">
              ·
            </span>
            <a
              href={BABONS_CAFE_INFO.phoneHref}
              className="hover:text-[#FE750C] transition-colors tabular-nums py-0.5"
            >
              {BABONS_CAFE_INFO.phoneDisplay}
            </a>
          </div>
        </motion.div>

        {/* Monumental Chunky Retro Serif Wordmark with Krem Kanel Horizontal Stretch-Bounce Entry */}
        <div className="text-center">
          <h1 className="font-display text-[3.75rem] sm:text-[7.2rem] lg:text-[10.2rem] font-black leading-[0.86] tracking-[-0.035em] text-[#784B29] [text-wrap:balance] select-none flex flex-wrap items-baseline justify-center gap-x-[0.2em]">
            <span className="inline-block animate-kk-word-left">Babons</span>
            <span className="inline-block italic text-[#784B29] animate-kk-word-right">Cafe</span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3.5 sm:mt-5 max-w-[44ch] mx-auto text-[14px] sm:text-base font-medium text-[#784B29]/82 leading-relaxed px-2"
          >
            Warm fluffy brioche rolls, specialty espresso, dreamy soft serve &amp; frosty slushies
            — crafted fresh daily in Ramnagar, Agartala.
          </motion.p>
        </div>

        {/* Hero Visual Stage: Centered Tall Brioche Frame Flanked by Subtle Parallax Floating Coffee & Snack Graphics */}
        <div className="mt-8 sm:mt-12 mx-auto max-w-[1140px] relative">
          {/* DESKTOP / TABLET LEFT-SIDE PARALLAX FLOATING GRAPHICS */}
          <motion.figure
            aria-hidden="true"
            data-testid="hero-parallax-coffee-left"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.55, ease: [0.19, 1, 0.22, 1] }}
            style={{ y: floatCoffeeTopLeftY, rotate: floatCoffeeTopLeftRotate }}
            className="hidden md:block pointer-events-none select-none absolute top-6 lg:top-8 left-0 lg:left-4 z-20 w-[128px] lg:w-[164px] aspect-[4/4.4] rounded-[24px] overflow-hidden bg-[#784B29] ring-[5px] ring-[#F6F5F0] shadow-[0_22px_48px_rgba(66,35,14,0.2)] will-change-transform"
          >
            <img
              src={IMAGES.hotCoffee}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </motion.figure>

          <motion.figure
            aria-hidden="true"
            data-testid="hero-parallax-snack-left"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.65, ease: [0.19, 1, 0.22, 1] }}
            style={{ y: floatSnackBottomLeftY, rotate: floatSnackBottomLeftRotate }}
            className="hidden md:block pointer-events-none select-none absolute bottom-10 lg:bottom-14 left-3 lg:left-10 z-20 w-[116px] lg:w-[148px] aspect-square rounded-[24px] overflow-hidden bg-[#9B663A] ring-[5px] ring-[#F6F5F0] shadow-[0_22px_48px_rgba(66,35,14,0.2)] will-change-transform"
          >
            <img
              src={IMAGES.pistachioLotusRolls}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </motion.figure>

          {/* DESKTOP / TABLET RIGHT-SIDE PARALLAX FLOATING GRAPHICS */}
          <motion.figure
            aria-hidden="true"
            data-testid="hero-parallax-coffee-right"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.6, ease: [0.19, 1, 0.22, 1] }}
            style={{ y: floatIcedTopRightY, rotate: floatIcedTopRightRotate }}
            className="hidden md:block pointer-events-none select-none absolute top-4 lg:top-6 right-0 lg:right-4 z-20 w-[124px] lg:w-[158px] aspect-[4/4.5] rounded-[24px] overflow-hidden bg-[#BED9EB] ring-[5px] ring-[#F6F5F0] shadow-[0_22px_48px_rgba(66,35,14,0.2)] will-change-transform"
          >
            <img
              src={IMAGES.coldCoffee}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </motion.figure>

          <motion.figure
            aria-hidden="true"
            data-testid="hero-parallax-snack-right"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.7, ease: [0.19, 1, 0.22, 1] }}
            style={{ y: floatSoftServeBottomRightY, rotate: floatSoftServeBottomRightRotate }}
            className="hidden md:block pointer-events-none select-none absolute bottom-12 lg:bottom-16 right-4 lg:right-12 z-20 w-[114px] lg:w-[144px] aspect-square rounded-[24px] overflow-hidden bg-[#FFDBC6] ring-[5px] ring-[#F6F5F0] shadow-[0_22px_48px_rgba(66,35,14,0.2)] will-change-transform"
          >
            <img
              src={IMAGES.softServeSwirl}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </motion.figure>

          {/* CENTERED MAIN HERO PHOTO + COMPACT MOBILE PARALLAX CORNER GRAPHICS */}
          <div className="mx-auto max-w-[660px] relative">
            {/* Mobile Compact Floating Coffee Peek (Upper-Left) */}
            <motion.figure
              aria-hidden="true"
              data-testid="hero-parallax-mobile-coffee"
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.55, ease: [0.19, 1, 0.22, 1] }}
              style={{ y: mobileFloatLeftY }}
              className="md:hidden pointer-events-none select-none absolute -top-4 left-2 z-20 w-[72px] h-[72px] rounded-[18px] overflow-hidden bg-[#784B29] ring-[3px] ring-[#F6F5F0] shadow-[0_14px_28px_rgba(66,35,14,0.24)] -rotate-6 will-change-transform"
            >
              <img
                src={IMAGES.hotCoffee}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.figure>

            {/* Mobile Compact Floating Snack Peek (Lower-Right) */}
            <motion.figure
              aria-hidden="true"
              data-testid="hero-parallax-mobile-snack"
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.62, ease: [0.19, 1, 0.22, 1] }}
              style={{ y: mobileFloatRightY }}
              className="md:hidden pointer-events-none select-none absolute bottom-14 right-2 z-20 w-[72px] h-[72px] rounded-[18px] overflow-hidden bg-[#FFDBC6] ring-[3px] ring-[#F6F5F0] shadow-[0_14px_28px_rgba(66,35,14,0.24)] rotate-6 will-change-transform"
            >
              <img
                src={IMAGES.pistachioLotusRolls}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.figure>

            <motion.figure
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.42, ease: [0.19, 1, 0.22, 1] }}
              className="kk-photo-frame bg-[#784B29] aspect-[4/3.55] sm:aspect-[670/620] relative"
            >
              <motion.img
                style={{ scale: mediaScale, y: mediaY }}
                src={IMAGES.heroBrioche}
                alt="Freshly baked ultra-fluffy cinnamon brioche rolls glistening with vanilla cream cheese frosting at Babons Cafe"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover will-change-transform"
              />
            </motion.figure>

            {/* Tactile Quick-Jump CTA Pill (Full-width comfortable 48px target on mobile, corner-anchored on desktop) */}
            <div className="mt-4 flex justify-center sm:block sm:mt-0">
              <a
                href="#warm"
                className="sm:absolute sm:-bottom-6 sm:right-6 inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full bg-[#42230E] hover:bg-[#FE750C] text-[#F2E5BC] font-bold text-xs uppercase tracking-[0.14em] shadow-[0_14px_30px_rgba(66,35,14,0.32)] transition-all active:scale-95 z-20"
              >
                <span>Explore Today&rsquo;s Menu</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Exact Krem & Kanel Interactive Rising Chocolate Liquid Jelly Wave Transition (`pb-row-hero__jelly`) */}
      <div ref={jellyTrackRef} className="relative mt-6 sm:mt-10 pt-8 sm:pt-16 pb-14 sm:pb-24">
        {/* Background: Top vanilla seamlessly swallowed by rising interactive liquid chocolate wave */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 bottom-0 flex flex-col"
        >
          <LiquidJellyWave
            direction="bottom"
            progress={jellyProgress}
            fillColor="#784B29"
            className="h-[150px] sm:h-[260px] shrink-0"
          />
          <div className="flex-1 bg-[#784B29] -mt-[2px]" />
        </div>

        {/* Exact Krem Kanel Staggered Alternating Pastel Opening Hours Stack floating over the rising chocolate wave */}
        <div
          id="hours"
          aria-label="Opening hours"
          className="relative z-10 mx-auto max-w-[960px] px-4 sm:px-8 flex flex-col gap-3 sm:gap-4 pt-8 sm:pt-16"
        >
          {HERO_OPENING_CARDS.map((card, idx) => {
            const isGlace = card.tone === 'glace';
            const isRight = card.align === 'right';

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, x: isRight ? 48 : -48, scale: 0.96 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  x: { type: 'spring', stiffness: 175, damping: 15, delay: idx * 0.07 },
                  scale: { type: 'spring', stiffness: 210, damping: 16, delay: idx * 0.07 },
                  opacity: { duration: 0.28, delay: idx * 0.07 },
                }}
                whileHover={{
                  scale: 1.02,
                  transition: { type: 'spring', stiffness: 380, damping: 18 },
                }}
                className={`w-full sm:w-[74%] md:w-[68%] rounded-[20px] sm:rounded-[22px] px-5 sm:px-9 py-5 sm:py-8 ${
                  isGlace ? 'bg-[#BED9EB]' : 'bg-[#FFDBC6]'
                } ${isRight ? 'sm:ml-auto' : 'sm:mr-auto'} text-[#784B29] shadow-[0_16px_34px_rgba(36,17,6,0.22)]`}
              >
                {card.kicker && (
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#784B29]/75 mb-2.5 sm:mb-3">
                    {card.kicker}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6">
                  <p className="font-display text-[1.8rem] sm:text-[2.45rem] font-black leading-none text-[#784B29]">
                    {card.dayLabel}
                  </p>
                  <div className="sm:text-right">
                    <p className="text-[15px] sm:text-xl font-extrabold text-[#42230E] tabular-nums">
                      {card.timeLabel}
                    </p>
                    {card.subLabel && (
                      <p className="text-xs sm:text-[13px] font-semibold text-[#784B29]/82 mt-0.5 tabular-nums">
                        {card.subLabel}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
