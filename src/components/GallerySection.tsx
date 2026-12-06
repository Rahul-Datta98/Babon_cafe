import React from 'react';
import { motion } from 'motion/react';
import { BABONS_CAFE_INFO, GALLERY_PHOTOS, PATRON_NOTES } from '../data/cafeData';

export const GallerySection: React.FC = () => {
  const [heroPhoto, ...secondaryPhotos] = GALLERY_PHOTOS;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-20 px-4 sm:px-10 lg:px-14 py-10 sm:py-14 border-t border-[#3B1F0E]/10"
    >
      <motion.div
        initial={{ opacity: 0.9, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4"
      >
        <div className="space-y-1.5 sm:space-y-2">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.1em] uppercase text-[#9E601B]">
            Inside Babons Cafe
          </p>
          <h2
            id="gallery-heading"
            className="font-script text-[1.95rem] sm:text-4xl text-[#2B170C]"
          >
            Warm Lighting, Slow Pours &amp; Crisp Snacks
          </h2>
        </div>
        <p className="text-[13.5px] sm:text-sm text-[#5C402D] max-w-[44ch] leading-relaxed">
          {BABONS_CAFE_INFO.reviewSummary}.
        </p>
      </motion.div>

      {/* Editorial asymmetric photo gallery with frosted dark glass captions */}
      <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        <motion.figure
          initial={{ opacity: 0.9, y: 16, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#3B1F0E] min-h-[245px] sm:min-h-[395px] group shadow-[0_18px_36px_rgba(43,23,12,0.16)]"
        >
          <img
            src={heroPhoto.image}
            alt={heroPhoto.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <figcaption className="absolute inset-x-2.5 sm:inset-x-3 bottom-2.5 sm:bottom-3 rounded-xl bg-[#24130A]/70 backdrop-blur-md border border-[#FEF4E8]/18 p-3.5 sm:p-5 text-[#FEF4E8]">
            <p className="text-sm sm:text-base font-bold">{heroPhoto.title}</p>
            <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-[#FEF4E8]/85 max-w-[52ch]">
              {heroPhoto.caption}
            </p>
          </figcaption>
        </motion.figure>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-5">
          <motion.figure
            initial={{ opacity: 0.9, y: 16, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.42, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-2xl overflow-hidden bg-[#3B1F0E] aspect-[16/10] lg:aspect-auto lg:h-[214px] group shadow-[0_14px_28px_rgba(43,23,12,0.14)]"
          >
            <img
              src={secondaryPhotos[0].image}
              alt={secondaryPhotos[0].imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <figcaption className="absolute inset-x-2.5 bottom-2.5 rounded-xl bg-[#24130A]/70 backdrop-blur-md border border-[#FEF4E8]/18 p-3 sm:p-3.5 text-[#FEF4E8]">
              <p className="text-xs sm:text-sm font-bold">{secondaryPhotos[0].title}</p>
              <p className="text-[11px] sm:text-xs text-[#FEF4E8]/82 line-clamp-2">
                {secondaryPhotos[0].caption}
              </p>
            </figcaption>
          </motion.figure>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-5">
            {secondaryPhotos.slice(1).map((photo, i) => (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0.9, y: 16, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.42, delay: 0.08 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-2xl overflow-hidden bg-[#F6E6D2] aspect-square lg:h-[164px] lg:aspect-auto group border border-[#3B1F0E]/10 shadow-[0_12px_24px_rgba(43,23,12,0.1)]"
              >
                <img
                  src={photo.image}
                  alt={photo.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <figcaption className="absolute inset-x-2 bottom-2 rounded-lg bg-[#24130A]/74 backdrop-blur-md border border-[#FEF4E8]/16 px-2.5 py-1.5 sm:py-2 text-[#FEF4E8]">
                  <p className="text-[11px] sm:text-xs font-bold leading-snug">{photo.title}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>

      {/* Neighborhood Patron Notes — Swipeable carousel on mobile, 3-col grid on desktop */}
      <div className="mt-7 sm:mt-10 flex md:grid md:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar">
        {PATRON_NOTES.map((note, idx) => (
          <motion.blockquote
            key={note.id}
            initial={{ opacity: 0.9, y: 16, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-[270px] md:min-w-0 snap-center shrink-0 md:shrink glass-parchment rounded-2xl p-5 space-y-3"
          >
            <p className="text-[13.5px] sm:text-sm leading-relaxed text-[#452D1E]">
              &ldquo;{note.quote}&rdquo;
            </p>
            <footer className="text-xs text-[#7D573A] pt-2 border-t border-[#3B1F0E]/10">
              <span className="font-bold text-[#2B170C]">{note.name}</span>
              <span aria-hidden="true"> · </span>
              <span>{note.neighborhood}</span>
              <div className="mt-0.5 text-[11px] text-[#9E601B]">
                Favorite: {note.favoriteItem}
              </div>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
};
