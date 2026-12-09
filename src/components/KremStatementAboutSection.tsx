import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { MapPin } from 'lucide-react';
import { BABONS_CAFE_INFO, IMAGES } from '../data/cafeData';
import { LiquidJellyWave } from './LiquidJellyWave';

export const KremStatementAboutSection: React.FC = () => {
  const swirlRef = useRef<HTMLDivElement | null>(null);
  const swirlInView = useInView(swirlRef, { once: true, amount: 0.2 });

  const aboutRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: aboutJellyProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'start 20%'],
  });

  const { scrollYProgress: aboutParallaxProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  });

  const secondaryImgY = useTransform(aboutParallaxProgress, [0, 1], [44, -44]);
  const mainImgScale = useTransform(aboutParallaxProgress, [0, 0.7], [1.08, 1]);

  return (
    <>
      {/* Exact Krem & Kanel Swirl Fun-Zone Banner (`pb-row-swirl`) on Chocolate Canvas */}
      <section
        aria-label="Take-out fun zone statement"
        className="bg-[#784B29] text-[#F2E5BC] px-3 sm:px-6 lg:px-8 pt-2 pb-10 sm:pb-14"
      >
        <motion.div
          ref={swirlRef}
          initial={{ opacity: 0, y: 30, scale: 0.985 }}
          animate={swirlInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.985 }}
          transition={{ duration: 0.72, ease: [0.19, 1, 0.22, 1] }}
          className="relative mx-auto max-w-[1380px] rounded-[24px] sm:rounded-[34px] bg-[#9B663A] py-20 sm:py-28 lg:py-36 px-5 sm:px-10 lg:px-14 overflow-hidden shadow-[0_28px_70px_rgba(36,17,6,0.3)]"
        >
          {/* Giant Continuously Rotating Cinnamon-Swirl Spiral Backdrop (`.pb-row-swirl__swirl`) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <svg
              viewBox="0 0 800 800"
              fill="none"
              className="w-[135vw] sm:w-[115vw] lg:w-[96vw] max-w-[1480px] aspect-square text-[#8B5A32] animate-swirl-spin"
            >
              <path
                d="M400 778C191 778 22 609 22 400C22 191 191 22 400 22C609 22 778 191 778 400C778 584 629 732 445 732C280 732 146 598 146 433C146 286 266 166 413 166C542 166 646 270 646 399C646 510 556 600 445 600C350 600 272 522 272 427C272 346 338 280 419 280C486 280 540 334 540 401C540 454 497 498 444 498"
                stroke="currentColor"
                strokeWidth="38"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="relative z-10 mx-auto max-w-[1140px] text-center">
            <h2 className="font-display text-[2.45rem] sm:text-[4.3rem] lg:text-[5.9rem] font-black leading-[1.08] tracking-[-0.025em] text-[#F2E5BC] [text-wrap:balance]">
              <span>Clearly, you&rsquo;ve </span>

              {/* Inline Photo #1: Exact CSS center-slit clip-path wipe (`inset(50% 0 50% 0)` -> `inset(0)`) + inner img `scale(1.7 -> 1)` */}
              <span
                className={`kk-slit-reveal ${swirlInView ? 'is-open' : ''} inline-block align-middle mx-1.5 sm:mx-3 -mt-2 w-[64px] h-[64px] sm:w-[104px] sm:h-[104px] lg:w-[132px] lg:h-[132px] rounded-[18px] overflow-hidden shadow-[0_14px_30px_rgba(36,17,6,0.4)] bg-[#BED9EB] hover:scale-105 hover:-rotate-3 transition-transform duration-300`}
                style={{ transitionDelay: swirlInView ? '140ms' : '0ms' }}
              >
                <img
                  src={IMAGES.softServeSwirl}
                  alt="Swirled vanilla and berry soft-serve ice cream"
                  referrerPolicy="no-referrer"
                  className="kk-slit-img w-full h-full object-cover will-change-transform"
                  style={{ transitionDelay: swirlInView ? '200ms' : '0ms' }}
                />
              </span>

              <span> just stepped into the take-out </span>

              {/* Inline Photo #2: Exact CSS center-slit clip-path wipe + inner img `scale(1.7 -> 1)` */}
              <span
                className={`kk-slit-reveal ${swirlInView ? 'is-open' : ''} inline-block align-middle mx-1.5 sm:mx-3 -mt-2 w-[64px] h-[64px] sm:w-[104px] sm:h-[104px] lg:w-[132px] lg:h-[132px] rounded-[18px] overflow-hidden shadow-[0_14px_30px_rgba(36,17,6,0.4)] bg-[#FFDBC6] hover:scale-105 hover:rotate-3 transition-transform duration-300`}
                style={{ transitionDelay: swirlInView ? '280ms' : '0ms' }}
              >
                <img
                  src={IMAGES.caramelCoulis}
                  alt="Golden caramel coulis and dark Belgian chocolate pouring over soft serve"
                  referrerPolicy="no-referrer"
                  className="kk-slit-img w-full h-full object-cover will-change-transform"
                  style={{ transitionDelay: swirlInView ? '340ms' : '0ms' }}
                />
              </span>

              <span className="italic text-[#FFDBC6]"> fun zone.</span>
            </h2>
          </div>
        </motion.div>
      </section>

      {/* Exact Krem & Kanel Warm Vanilla About Section with Top Melting Chocolate Jelly Drip (`pb-row-about__jelly`) */}
      <section
        ref={aboutRef}
        id="about"
        aria-labelledby="about-heading"
        className="relative scroll-mt-24 bg-[#F6F5F0] text-[#784B29] pb-20 sm:pb-28 overflow-x-clip"
      >
        {/* Top Melting Chocolate Liquid Jelly Wave dripping from the chocolate band into vanilla About */}
        <div className="w-full -mt-[2px]">
          <LiquidJellyWave
            direction="top"
            progress={aboutJellyProgress}
            fillColor="#784B29"
            className="h-[130px] sm:h-[210px] lg:h-[250px]"
          />
        </div>

        <div className="mx-auto max-w-[1260px] px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Tilted Orange-Bordered About Stamp + Editorial Story Copy (exact `.pb-row-about__title` + content) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] }}
            className="lg:col-span-6 space-y-6 order-2 lg:order-1"
          >
            {/* Exact Krem & Kanel tilted `-3.72deg` orange-bordered `About` stamp */}
            <motion.div
              initial={{ opacity: 0, scale: 0.82, rotate: -9 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -3.72 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: 'spring', stiffness: 240, damping: 14 }}
              className="inline-block kk-about-stamp px-4 sm:px-5 py-2 sm:py-2.5 bg-[#F6F5F0]"
            >
              <span className="font-display text-2xl sm:text-3xl font-black text-[#FE750C] leading-none tracking-[-0.02em]">
                About
              </span>
            </motion.div>

            <h2
              id="about-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-black leading-[1.02] tracking-[-0.02em] text-[#784B29] [text-wrap:balance]"
            >
              A delicious detour you won&rsquo;t forget — finger-lickin&rsquo; guaranteed!
            </h2>

            <div className="space-y-4 text-base sm:text-[17px] leading-relaxed text-[#784B29]/86">
              <p>
                Right on Road Number 3, Ronaldsay Road in Ramnagar, Babons Cafe brings indulgence
                and good times with friends together at one warm neighborhood counter. Nothing
                beats a warm, pillowy glazed brioche roll&hellip; Okay, maybe that&rsquo;s up for
                debate, but definitely not when it&rsquo;s pulled fresh out of our oven and paired
                with velvety specialty coffee.
              </p>
              <p>
                That said, we&rsquo;ll admit a classic swirled soft-serve cone or an icy Matcha
                Lemonade slush is pretty hard to beat in Agartala&rsquo;s warm evenings too. So why
                choose? We&rsquo;re serving up the best of both worlds—with plenty of options, zero
                compromises, and all the good vibes.
              </p>
            </div>

            {/* Subtle Pastel Stat Strip */}
            <div className="pt-2 grid grid-cols-2 gap-3 sm:gap-4 max-w-[460px]">
              <div className="rounded-[18px] bg-[#FFDBC6] px-5 py-4 text-[#784B29]">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#784B29]/70">
                  Google Rating
                </p>
                <p className="font-display text-3xl font-black mt-0.5 tabular-nums">
                  {BABONS_CAFE_INFO.rating}
                </p>
              </div>
              <div className="rounded-[18px] bg-[#BED9EB] px-5 py-4 text-[#784B29]">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#784B29]/70">
                  Counter Style
                </p>
                <p className="font-display text-3xl font-black mt-0.5">Walk-In</p>
              </div>
            </div>

            <div className="pt-1">
              <a
                href="#visit"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-[#784B29] hover:bg-[#FE750C] text-[#F2E5BC] text-xs font-extrabold uppercase tracking-[0.14em] transition-colors active:scale-95"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Find Us on Ronaldsay Road</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Main Rounded-[30px] Interior Photo + Floating Parallax Secondary Photo (`.pb-row-about__secondaryMedia`) */}
          <div className="lg:col-span-6 relative order-1 lg:order-2">
            <motion.figure
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.85, ease: [0.19, 1, 0.22, 1] }}
              className="kk-photo-frame aspect-[4/4.6] sm:aspect-[3/3.55] bg-[#784B29] lg:mr-14"
            >
              <motion.img
                style={{ scale: mainImgScale }}
                src={IMAGES.cafeInterior}
                alt="Warm cozy interior and coffee counter at Babons Cafe in Ramnagar, Agartala"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover will-change-transform"
              />
            </motion.figure>

            {/* Floating Secondary Parallax Detail Card matching Krem & Kanel's desktop floating accent photo */}
            <motion.figure
              style={{ y: secondaryImgY }}
              className="hidden xl:block absolute -top-8 -right-4 w-[210px] aspect-[4/4.6] rounded-[22px] overflow-hidden bg-[#784B29] shadow-[0_24px_52px_rgba(66,35,14,0.28)] ring-4 ring-[#F6F5F0] will-change-transform"
            >
              <img
                src={IMAGES.latteTiramisu}
                alt="Artisan microfoam latte and cocoa-dusted brioche roll"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </motion.figure>
          </div>
        </div>
      </section>
    </>
  );
};
