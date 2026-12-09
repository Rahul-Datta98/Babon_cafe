import React from 'react';
import { motion } from 'motion/react';
import { Clock, ExternalLink, MapPin, Phone, Star } from 'lucide-react';
import { BABONS_CAFE_INFO } from '../data/cafeData';
import { BabonsMap } from './BabonsMap';

export const VisitSection: React.FC = () => {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="scroll-mt-24 bg-[#F6F5F0] text-[#784B29] pt-6 pb-20 sm:pb-28 px-4 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1220px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#9B663A]">
            Ramnagar · Agartala · Tripura
          </p>
          <h2
            id="visit-heading"
            className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-black leading-[0.95] tracking-[-0.025em] text-[#784B29] mt-2"
          >
            Drop by the counter
          </h2>
          <p className="mt-3 max-w-[46ch] mx-auto text-sm sm:text-base text-[#784B29]/78">
            No table reservations needed — walk right up on Ronaldsay Road for warm fluffy rolls,
            freshly pulled espresso, and frosty soft serve.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Soft Pastel Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 190, damping: 20 }}
            className="lg:col-span-5 rounded-[28px] bg-[#FFDBC6]/65 border border-[#784B29]/12 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-3 pb-5 border-b border-[#784B29]/14">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#784B29]/70">
                    Our Counter
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl font-black text-[#42230E] mt-0.5">
                    {BABONS_CAFE_INFO.name}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#784B29] text-[#F2E5BC] text-xs font-extrabold shrink-0">
                  <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>{BABONS_CAFE_INFO.rating}</span>
                </span>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-full bg-[#F6F5F0] text-[#784B29] inline-flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#784B29]/68">
                    Address
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-bold text-[#42230E] leading-snug">
                    {BABONS_CAFE_INFO.fullAddress}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#784B29]/70 tabular-nums">
                    {BABONS_CAFE_INFO.coordinatesLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-full bg-[#F6F5F0] text-[#784B29] inline-flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#784B29]/68">
                    Phone
                  </p>
                  <a
                    href={BABONS_CAFE_INFO.phoneHref}
                    className="mt-0.5 inline-block font-display text-2xl sm:text-3xl font-black text-[#42230E] hover:text-[#FE750C] transition-colors tabular-nums"
                  >
                    {BABONS_CAFE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-full bg-[#F6F5F0] text-[#784B29] inline-flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#784B29]/68">
                    Opening Hours
                  </p>
                  <div className="mt-1.5 space-y-1 text-xs sm:text-sm font-semibold text-[#42230E] tabular-nums">
                    <div className="flex items-center justify-between gap-2">
                      <span>Mon – Sat</span>
                      <span>10:00 AM – 2:00 PM</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#784B29]/75">Evening</span>
                      <span>5:00 PM – 10:00 PM</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#784B29]/12 text-[#784B29]/75">
                      <span>Sunday</span>
                      <span className="font-bold uppercase">Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-[#784B29]/14 flex flex-wrap gap-3">
              <a
                href={BABONS_CAFE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[160px] h-12 px-5 rounded-full bg-[#784B29] hover:bg-[#FE750C] text-[#F2E5BC] text-xs font-extrabold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={BABONS_CAFE_INFO.phoneHref}
                className="h-12 px-5 rounded-full border-2 border-[#784B29] text-[#784B29] hover:bg-[#784B29] hover:text-[#F2E5BC] text-xs font-extrabold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Call</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Live Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 190, damping: 20, delay: 0.08 }}
            className="lg:col-span-7 flex flex-col justify-between gap-3"
          >
            <BabonsMap />
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-medium text-[#784B29]/75">
              <span>Tap the chocolate pin on the map for quick directions to Ronaldsay Road.</span>
              <a
                href={BABONS_CAFE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#784B29] underline hover:text-[#FE750C] inline-flex items-center gap-1"
              >
                <span>Open full Google Maps</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
