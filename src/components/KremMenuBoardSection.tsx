import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  ALL_KREM_ITEMS,
  COFFEE_MENU,
  FROSTY_TRIPTYCH,
  KremMenuItem,
  KremSectionKey,
  SLUSH_MENU,
  SOFT_SERVE_MENU,
  WARM_ROLLS,
  WARM_TRIPTYCH,
} from '../data/cafeData';
import { filterKremMenu, formatInr } from '../utils/cafeLogic';
import { BouncyHeading } from './BouncyHeading';

interface KremMenuBoardSectionProps {
  onSelectItem: (item: KremMenuItem) => void;
}

interface ChapterPhoto {
  src: string;
  alt: string;
  caption: string;
}

interface MenuRowProps {
  item: KremMenuItem;
  theme: 'cinnamon' | 'glace';
  onSelect: (item: KremMenuItem) => void;
}

const MenuRow: React.FC<MenuRowProps> = ({ item, theme, onSelect }) => {
  const isCinnamon = theme === 'cinnamon';
  const dividerClass = isCinnamon ? 'border-[#F2E5BC]/22' : 'border-[#784B29]/20';
  const hoverBgClass = isCinnamon
    ? 'hover:bg-[#784B29]/38 active:bg-[#784B29]/50'
    : 'hover:bg-[#784B29]/10 active:bg-[#784B29]/16';
  const titleClass = isCinnamon
    ? 'text-[#F2E5BC] group-hover:text-white'
    : 'text-[#784B29] group-hover:text-[#42230E]';
  const descClass = isCinnamon ? 'text-[#F2E5BC]/84' : 'text-[#784B29]/84';
  const accentClass = isCinnamon ? 'text-[#FFDBC6]' : 'text-[#FE750C]';
  const priceClass = isCinnamon ? 'text-[#F2E5BC]' : 'text-[#42230E]';
  const dotLineClass = isCinnamon ? 'border-[#F2E5BC]/28' : 'border-[#784B29]/25';

  return (
    <li className={`border-b ${dividerClass} last:border-b-0`}>
      <button
        type="button"
        onClick={() => onSelect(item)}
        data-testid={`menu-item-${item.id}`}
        className={`group w-full min-h-[58px] text-left py-4 sm:py-5 px-3 -mx-3 rounded-2xl ${hoverBgClass} transition-all active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-current`}
      >
        <div className="flex items-baseline justify-between gap-3 sm:gap-4">
          <div className="min-w-0">
            <div className="flex items-baseline flex-wrap gap-x-2 gap-y-0.5">
              <span
                className={`font-display text-[1.35rem] sm:text-[1.7rem] font-black transition-colors leading-tight ${titleClass}`}
              >
                {item.name}
              </span>
              {item.highlight && (
                <span
                  className={`text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.14em] ${accentClass}`}
                >
                  · {item.highlight}
                </span>
              )}
            </div>
            {item.description && (
              <p className={`mt-1 text-[13px] sm:text-sm leading-relaxed max-w-[46ch] ${descClass}`}>
                {item.description}
              </p>
            )}
          </div>

          {typeof item.price === 'number' && (
            <span
              className={`font-sans text-[15px] sm:text-lg font-extrabold tabular-nums shrink-0 inline-flex items-center gap-1 ${priceClass}`}
            >
              <span>{formatInr(item.price, Boolean(item.isAddon))}</span>
              <ArrowUpRight
                className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                aria-hidden="true"
              />
            </span>
          )}
        </div>

        {/* Multi-size sub-options matching Krem Kanel's Small / Medium / Large columns */}
        {item.sizes && item.sizes.length > 0 && (
          <ul className="mt-2.5 space-y-1.5 pl-0 sm:pl-1">
            {item.sizes.map((size) => (
              <li
                key={size.label}
                className={`flex items-center justify-between gap-3 text-[13px] sm:text-sm font-semibold ${descClass}`}
              >
                <span>{size.label}</span>
                <span
                  aria-hidden="true"
                  className={`flex-1 border-b border-dotted ${dotLineClass}`}
                />
                <span className={`font-extrabold tabular-nums ${priceClass}`}>
                  {formatInr(size.price)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </button>
    </li>
  );
};

interface KremMenuChapterCardProps {
  id: string;
  headingId: string;
  title: string;
  theme: 'cinnamon' | 'glace';
  photos: readonly ChapterPhoto[];
  groups: Array<{
    title: string;
    meta: string;
    items: KremMenuItem[];
  }>;
  onSelectItem: (item: KremMenuItem) => void;
}

/**
 * Exact clone of Krem & Kanel's `.pb-row-menu` split-column section:
 * - Rounded-[30px] color-coded container (#9B663A cinnamon for Warm, #BED9EB ice-blue for Frosty)
 * - Desktop (`lg+`): Sticky left portrait photo frame where photo #2 and photo #3 scale smoothly
 *   from `scale(0)` to `scale(1)` directly on top of photo #1 as you scroll through the menu items!
 * - Mobile (`< lg`): Horizontal snap-scroll portrait photo carousel with interactive dot pagination & captions.
 */
const KremMenuChapterCard: React.FC<KremMenuChapterCardProps> = ({
  id,
  headingId,
  title,
  theme,
  photos,
  groups,
  onSelectItem,
}) => {
  const chapterRef = useRef<HTMLElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: chapterRef,
    offset: ['start start', 'end end'],
  });

  // Exact Krem & Kanel `modules-pb-row-menu` scroll-linked scaling stack (`scale: [0, 1]`)
  const img2Scale = useTransform(scrollYProgress, [0.16, 0.46], [0, 1]);
  const img2Radius = useTransform(scrollYProgress, [0.16, 0.46], [120, 30]);
  const img3Scale = useTransform(scrollYProgress, [0.52, 0.84], [0, 1]);
  const img3Radius = useTransform(scrollYProgress, [0.52, 0.84], [120, 30]);

  // Subtle ambient parallax zoom on the base photo
  const img1Scale = useTransform(scrollYProgress, [0, 0.4], [1.06, 1]);

  const handleMobileCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.clientWidth ?? 260;
    const gap = 14;
    const idx = Math.round(el.scrollLeft / (cardWidth + gap));
    setActiveSlide(Math.max(0, Math.min(photos.length - 1, idx)));
  };

  const scrollToSlide = (idx: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const target = el.children[idx] as HTMLElement | undefined;
    if (target) {
      el.scrollTo({ left: target.offsetLeft - 20, behavior: 'smooth' });
      setActiveSlide(idx);
    }
  };

  const isCinnamon = theme === 'cinnamon';
  const cardBg = isCinnamon ? 'bg-[#9B663A] text-[#F2E5BC]' : 'bg-[#BED9EB] text-[#784B29]';
  const headingColor = isCinnamon ? 'text-[#F2E5BC]' : 'text-[#784B29]';
  const groupDivider = isCinnamon ? 'border-[#F2E5BC]/35' : 'border-[#784B29]/30';
  const groupMeta = isCinnamon ? 'text-[#FFDBC6]' : 'text-[#784B29]/80';
  const dotActive = isCinnamon ? 'bg-[#F2E5BC] w-6' : 'bg-[#784B29] w-6';
  const dotIdle = isCinnamon ? 'bg-[#F2E5BC]/35 w-2' : 'bg-[#784B29]/30 w-2';

  return (
    <section
      ref={chapterRef}
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-32 md:scroll-mt-24 px-3 sm:px-6 lg:px-8 pb-5 sm:pb-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.06 }}
        transition={{ duration: 0.72, ease: [0.19, 1, 0.22, 1] }}
        className={`mx-auto max-w-[1380px] rounded-[24px] sm:rounded-[34px] p-5 sm:p-8 lg:p-10 shadow-[0_28px_70px_rgba(36,17,6,0.28)] ${cardBg}`}
      >
        {/* Top Masked Character-Drop Display Title (`slidein-by-chars`) */}
        <div className="pt-2 sm:pt-5 pb-5 sm:pb-10 lg:pb-12">
          <BouncyHeading
            id={headingId}
            text={title}
            className={`font-display text-[2.95rem] sm:text-[5.6rem] lg:text-[7.2rem] font-black leading-[0.88] tracking-[-0.03em] ${headingColor}`}
          />
        </div>

        {/* Mobile Horizontal Snap-Scroll Portrait Carousel + Interactive Pagination Dots */}
        <div className="lg:hidden mb-7">
          <div
            ref={carouselRef}
            onScroll={handleMobileCarouselScroll}
            className="-mx-5 sm:-mx-8 px-5 sm:px-8 flex gap-3.5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-1"
          >
            {photos.map((photo) => (
              <figure
                key={photo.caption}
                className="snap-start shrink-0 w-[76vw] sm:w-[44vw] aspect-[257/285] rounded-[22px] overflow-hidden bg-[#42230E]/20 shadow-[0_14px_30px_rgba(36,17,6,0.22)]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </figure>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <p className={`text-xs font-bold truncate ${groupMeta}`}>
              {photos[activeSlide]?.caption}
            </p>
            <div className="flex items-center gap-1.5 shrink-0" aria-label="Gallery slide indicators">
              {photos.map((photo, idx) => (
                <button
                  key={photo.caption}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`View photo ${idx + 1}: ${photo.caption}`}
                  aria-current={activeSlide === idx ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeSlide === idx ? dotActive : dotIdle
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Desktop 2-Column Split: Left Sticky Scaling Photo Deck | Right Scrolling Menu Board */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Sticky Full-Height Scaling Image Stack (`data-scaling-img`) */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-[84px]">
            <div className="relative w-full h-[calc(100vh-116px)] min-h-[520px] max-h-[780px] rounded-[30px] overflow-hidden bg-[#42230E]/25 shadow-[0_26px_60px_rgba(36,17,6,0.3)]">
              {/* Layer 1: Base Photo */}
              <figure className="absolute inset-0 z-10 overflow-hidden rounded-[30px]">
                <motion.img
                  style={{ scale: img1Scale }}
                  src={photos[0].src}
                  alt={photos[0].alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover will-change-transform"
                />
              </figure>

              {/* Layer 2: Scales from 0 -> 1 directly over Layer 1 as you scroll */}
              {photos[1] && (
                <motion.figure
                  style={{
                    scale: img2Scale,
                    borderRadius: img2Radius,
                  }}
                  className="absolute inset-0 z-20 overflow-hidden origin-center shadow-[0_24px_60px_rgba(36,17,6,0.35)] will-change-transform"
                >
                  <img
                    src={photos[1].src}
                    alt={photos[1].alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </motion.figure>
              )}

              {/* Layer 3: Scales from 0 -> 1 directly over Layer 2 near bottom of section */}
              {photos[2] && (
                <motion.figure
                  style={{
                    scale: img3Scale,
                    borderRadius: img3Radius,
                  }}
                  className="absolute inset-0 z-30 overflow-hidden origin-center shadow-[0_24px_60px_rgba(36,17,6,0.38)] will-change-transform"
                >
                  <img
                    src={photos[2].src}
                    alt={photos[2].alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </motion.figure>
              )}
            </div>
          </div>

          {/* Right Column: Hairline-Divided Menu Subcategories */}
          <div className="lg:col-span-6 space-y-9 sm:space-y-12 pb-3 lg:py-2">
            {groups.map(
              (group) =>
                group.items.length > 0 && (
                  <div key={group.title}>
                    <div
                      className={`flex items-baseline justify-between gap-3 pb-3 border-b-2 ${groupDivider}`}
                    >
                      <h3
                        className={`font-display text-[1.7rem] sm:text-4xl font-black leading-tight ${headingColor}`}
                      >
                        {group.title}
                      </h3>
                      <span
                        className={`text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.15em] shrink-0 ${groupMeta}`}
                      >
                        {group.meta}
                      </span>
                    </div>
                    <ul className="mt-1">
                      {group.items.map((item) => (
                        <MenuRow
                          key={item.id}
                          item={item}
                          theme={theme}
                          onSelect={onSelectItem}
                        />
                      ))}
                    </ul>
                  </div>
                )
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export const KremMenuBoardSection: React.FC<KremMenuBoardSectionProps> = ({ onSelectItem }) => {
  const [sectionFilter, setSectionFilter] = useState<'all' | KremSectionKey>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const isFiltering = sectionFilter !== 'all' || searchQuery.trim().length > 0;
  const filteredResults = filterKremMenu(ALL_KREM_ITEMS, sectionFilter, searchQuery);

  const showWarm = sectionFilter === 'all' || sectionFilter === 'warm';
  const showFrosty = sectionFilter === 'all' || sectionFilter === 'frosty';

  const warmRollsFiltered = isFiltering
    ? filteredResults.filter((i) => i.subcategory === 'Our Famous Fluffy Rolls')
    : WARM_ROLLS;
  const coffeeFiltered = isFiltering
    ? filteredResults.filter((i) => i.subcategory === 'Coffee Menu')
    : COFFEE_MENU;
  const softServeFiltered = isFiltering
    ? filteredResults.filter((i) => i.subcategory === 'Soft Serve Ice Cream')
    : SOFT_SERVE_MENU;
  const slushFiltered = isFiltering
    ? filteredResults.filter((i) => i.subcategory === 'Artisanal Slush')
    : SLUSH_MENU;

  return (
    <div className="bg-[#784B29] text-[#F2E5BC] pt-3 sm:pt-6 pb-2">
      {/* Mobile-Sticky Compact Chapter Switcher (keeps mobile sticky chrome strictly under 15% height) */}
      <div
        data-testid="menu-sticky-tabs"
        className="sticky top-[62px] md:static z-30 bg-[#784B29]/95 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border-b border-[#F2E5BC]/14 md:border-b-0"
      >
        <div className="mx-auto max-w-[1380px] px-3 sm:px-6 lg:px-8 py-2 md:py-0 md:pb-5 md:border-b md:border-[#F2E5BC]/18">
          <div
            role="tablist"
            aria-label="Filter menu chapters"
            className="grid grid-cols-3 md:inline-flex items-center gap-1 p-1 rounded-full bg-[#42230E]/60 w-full md:w-fit"
          >
            {(
              [
                { key: 'all', label: 'Full Menu', shortLabel: 'All Menu' },
                { key: 'warm', label: "Warm 'n' Yummy", shortLabel: 'Warm Rolls' },
                { key: 'frosty', label: 'Frosty & Fabulous', shortLabel: 'Frosty' },
              ] as const
            ).map((tab) => {
              const active = sectionFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSectionFilter(tab.key)}
                  className={`h-10 px-2.5 sm:px-5 rounded-full text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.09em] sm:tracking-[0.11em] whitespace-nowrap shrink-0 transition-all focus-visible:outline-2 focus-visible:outline-[#F2E5BC] ${
                    active
                      ? 'bg-[#F2E5BC] text-[#784B29] shadow-sm'
                      : 'text-[#F2E5BC]/84 hover:text-white'
                  }`}
                >
                  <span className="sm:hidden">{tab.shortLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Search Input (scrolls naturally on mobile to preserve reading space; aligns inline on desktop; 16px prevents iOS zoom) */}
      <div className="mx-auto max-w-[1380px] px-3 sm:px-6 lg:px-8 pt-3 pb-4 md:pt-0 md:pb-0 md:-mt-[66px] md:mb-8 md:flex md:justify-end md:pointer-events-none relative z-30">
        <div className="relative w-full md:w-80 md:pointer-events-auto">
          <label htmlFor="krem-menu-search" className="sr-only">
            Search menu items
          </label>
          <Search
            className="w-4 h-4 text-[#F2E5BC]/65 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="krem-menu-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search rolls, coffee, slush..."
            className="w-full h-11 pl-11 pr-11 rounded-full bg-[#42230E]/55 border border-[#F2E5BC]/22 text-base sm:text-sm text-[#F2E5BC] placeholder:text-[#F2E5BC]/58 focus:outline-none focus:border-[#F2E5BC]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear menu search"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center text-[#F2E5BC]/80 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Empty Search State */}
      {isFiltering && filteredResults.length === 0 && (
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8 pb-8">
          <div className="rounded-[26px] bg-[#42230E]/45 p-8 sm:p-10 text-center space-y-3">
            <p className="font-display text-2xl sm:text-3xl font-black text-[#F2E5BC]">
              No treats matched &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-[#F2E5BC]/78">
              Try searching for Classic, Pistachio, Lotus, Tiramisu, Latte, Sorbet, or Matcha.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSectionFilter('all');
              }}
              className="min-h-[44px] px-6 rounded-full bg-[#F2E5BC] text-[#784B29] text-xs font-extrabold uppercase tracking-wider"
            >
              Show Full Menu
            </button>
          </div>
        </div>
      )}

      {/* CHAPTER 1: WARM 'N' YUMMY! — Signature #9B663A Cinnamon Card + Sticky Scaling Photo Deck */}
      {showWarm && (warmRollsFiltered.length > 0 || coffeeFiltered.length > 0) && (
        <KremMenuChapterCard
          id="warm"
          headingId="warm-menu-heading"
          title="Warm ‘n’ yummy!"
          theme="cinnamon"
          photos={WARM_TRIPTYCH}
          groups={[
            {
              title: 'Our Famous Fluffy Rolls',
              meta: 'Baked Fresh',
              items: warmRollsFiltered,
            },
            {
              title: 'Coffee Menu',
              meta: '12 oz',
              items: coffeeFiltered,
            },
          ]}
          onSelectItem={onSelectItem}
        />
      )}

      {/* CHAPTER 2: FROSTY & FABULOUS — Signature #BED9EB Ice-Blue Card + Sticky Scaling Photo Deck */}
      {showFrosty && (softServeFiltered.length > 0 || slushFiltered.length > 0) && (
        <KremMenuChapterCard
          id="frosty"
          headingId="frosty-menu-heading"
          title="Frosty & fabulous"
          theme="glace"
          photos={FROSTY_TRIPTYCH}
          groups={[
            {
              title: 'Soft Serve Ice Cream',
              meta: 'Swirled Fresh',
              items: softServeFiltered,
            },
            {
              title: 'Artisanal Slush',
              meta: '12 oz / 16 oz',
              items: slushFiltered,
            },
          ]}
          onSelectItem={onSelectItem}
        />
      )}
    </div>
  );
};
