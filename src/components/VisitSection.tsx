import React from 'react';
import { motion } from 'motion/react';
import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { BABONS_CAFE_INFO } from '../data/cafeData';
import { BabonsMap } from './BabonsMap';

export const VisitSection: React.FC = () => {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="scroll-mt-20 px-4 sm:px-10 lg:px-14 py-10 sm:py-14 border-t border-[#3B1F0E]/10"
    >
      <motion.div
        initial={{ opacity: 0.92, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch"
      >
        {/* Left: Authentic Ramnagar Location, Phone & Hours inside Frosted Glass Panel */}
        <div className="lg:col-span-5 glass-parchment rounded-[24px] sm:rounded-[26px] p-5 sm:p-8 flex flex-col justify-between space-y-5 sm:space-y-6">
          <div className="space-y-1.5 sm:space-y-2">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.1em] uppercase text-[#9E601B]">
              Walk In Anytime · Agartala
            </p>
            <h2
              id="visit-heading"
              className="font-script text-[1.95rem] sm:text-4xl text-[#2B170C]"
            >
              Visit Babons Cafe
            </h2>
            <p className="text-[13.5px] sm:text-sm text-[#5C402D] leading-relaxed">
              No bookings needed — simply walk in along Ronaldsay Road in Ramnagar for steaming kulhad tea, freshly brewed coffee, and warm bakery snacks.
            </p>
          </div>

          <dl className="space-y-4">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#B6711E] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#8A5D3B]">
                  Address
                </dt>
                <dd className="mt-0.5 text-sm font-medium text-[#2B170C]">
                  {BABONS_CAFE_INFO.fullAddress}
                </dd>
                <dd className="text-xs text-[#7D573A] tabular-nums mt-0.5">
                  GPS: {BABONS_CAFE_INFO.coordinatesLabel}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="w-5 h-5 text-[#B6711E] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#8A5D3B]">
                  Phone Desk
                </dt>
                <dd className="mt-0.5">
                  <a
                    href={BABONS_CAFE_INFO.phoneHref}
                    className="text-sm font-bold text-[#2B170C] hover:text-[#B6711E] transition-colors tabular-nums"
                  >
                    {BABONS_CAFE_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-[#B6711E] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="w-full">
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#8A5D3B]">
                  Opening Hours
                </dt>
                <dd className="mt-1 space-y-1.5">
                  {BABONS_CAFE_INFO.hours.map((entry) => (
                    <div
                      key={entry.days}
                      className="flex flex-wrap items-center justify-between gap-2 text-[13px] sm:text-sm border-b border-[#3B1F0E]/8 pb-1.5 last:border-none"
                    >
                      <span className="text-[#5C402D]">{entry.days}</span>
                      <span className="font-semibold text-[#2B170C] tabular-nums">
                        {entry.slots}
                      </span>
                    </div>
                  ))}
                </dd>
              </div>
            </div>
          </dl>
        </div>

        {/* Right: Live Interactive Google Map Location Card */}
        <div className="lg:col-span-7 glass-espresso rounded-[24px] sm:rounded-[26px] p-4 sm:p-6 text-[#FEF4E8] relative overflow-hidden flex flex-col justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.1em] uppercase text-[#F5C17A] flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Live Location Map</span>
              </p>
              <h3 className="font-script text-2xl sm:text-3xl text-[#FEF4E8] mt-0.5">
                Find Us on Ramnagar Road No. 3
              </h3>
            </div>

            <a
              href={BABONS_CAFE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-11 sm:h-10 inline-flex items-center justify-center gap-2 px-4 rounded-xl bg-[#D98E32] hover:bg-[#E49D43] text-[#24130A] text-xs font-bold transition-colors whitespace-nowrap shrink-0 shadow-lg focus-visible:outline-2 focus-visible:outline-[#FEF4E8]"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <BabonsMap />

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-[#FEF4E8]/80 px-1">
            <span>Tap the espresso pin for cafe details &amp; quick directions</span>
            <span className="text-[#F5C17A] tabular-nums font-medium">
              {BABONS_CAFE_INFO.coordinatesLabel} · Rated {BABONS_CAFE_INFO.rating}
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
