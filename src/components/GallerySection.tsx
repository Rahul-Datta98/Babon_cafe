import React from 'react';
import { motion } from 'motion/react';
import { BABONS_CAFE_INFO, GALLERY_PHOTOS } from '../data/cafeData';

export const GallerySection: React.FC = () => {
  const [heroPhoto, ...secondaryPhotos] = GALLERY_PHOTOS;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-20 px-4 sm:px-10 lg:px-14 py-10 sm:py-14 border-t border-[#1F140E]/10"
    >
      <motion.div
        initial={{ opacity: 0.9, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4"
      >
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#9E5D16]">
            Inside Babons Cafe · Ramnagar
          </p>
          <h2
            id="gallery-heading"
            className="font-display text-[1.95rem] sm:text-4xl font-semibold tracking-tight text-[#1F140E]"
          >
            Warm Lighting, Slow Pours &amp; <span className="italic font-medium text-[#9E5D16]">Crisp Snacks</span>
          </h2>
        </div>
        <p className="text-[13.5px] sm:text-sm text-[#5C4435] max-w-[44ch] leading-relaxed">
          {BABONS_CAFE_INFO.reviewSummary}.
        </p>
      </motion.div>

      {/* Editorial asymmetric photo gallery with measured contrast scrims */}
      <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        <motion.figure
          initial={{ opacity: 0.9, y: 16, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#1F140E] min-h-[245px] sm:min-h-[395px] group shadow-[0_18px_36px_rgba(20,13,9,0.14)]"
        >
          <img
            src={heroPhoto.image}
            alt={heroPhoto.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#140D09]/85 via-[#140D09]/25 to-transparent"
          />
          <figcaption className="absolute inset-x-4 sm:inset-x-6 bottom-4 sm:bottom-6 text-[#FBF7F1]">
            <p className="font-display text-base sm:text-lg font-semibold">{heroPhoto.title}</p>
            <p className="mt-1 text-xs sm:text-sm text-[#FBF7F1]/82 max-w-[50ch]">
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
            className="relative rounded-2xl overflow-hidden bg-[#1F140E] aspect-[16/10] lg:aspect-auto lg:h-[214px] group shadow-[0_14px_28px_rgba(20,13,9,0.12)]"
          >
            <img
              src={secondaryPhotos[0].image}
              alt={secondaryPhotos[0].imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#140D09]/85 via-[#140D09]/20 to-transparent"
            />
            <figcaption className="absolute inset-x-4 bottom-3.5 text-[#FBF7F1]">
              <p className="font-display text-sm sm:text-base font-semibold">
                {secondaryPhotos[0].title}
              </p>
              <p className="text-[11px] sm:text-xs text-[#FBF7F1]/80 line-clamp-2 mt-0.5">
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
                className="relative rounded-2xl overflow-hidden bg-[#F3ECE1] aspect-square lg:h-[164px] lg:aspect-auto group border border-[#1F140E]/10 shadow-[0_12px_24px_rgba(20,13,9,0.08)]"
              >
                <img
                  src={photo.image}
                  alt={photo.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#140D09]/82 via-[#140D09]/15 to-transparent"
                />
                <figcaption className="absolute inset-x-3 bottom-2.5 text-[#FBF7F1]">
                  <p className="text-[11px] sm:text-xs font-semibold leading-snug">{photo.title}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
