import React from 'react';
import { Coffee, Images, MapPin, Phone } from 'lucide-react';
import { BABONS_CAFE_INFO } from '../data/cafeData';

/**
 * Mobile-only floating frosted-espresso thumb dock for iOS & Android ergonomics.
 * Hidden completely on md+ viewports.
 */
export const MobileQuickDock: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pointer-events-none">
      <nav
        aria-label="Mobile quick actions"
        className="pointer-events-auto mx-auto max-w-[400px] glass-espresso rounded-2xl px-2 py-1.5 grid grid-cols-4 gap-1 shadow-[0_14px_34px_rgba(14,7,3,0.55)] ring-1 ring-[#F5C17A]/20"
      >
        <a
          href="#menu"
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-xl text-[#FEF4E8]/90 active:bg-white/10 transition-colors"
        >
          <Coffee className="w-4 h-4 text-[#F5C17A]" aria-hidden="true" />
          <span className="text-[10px] font-semibold tracking-wide">Menu</span>
        </a>

        <a
          href="#gallery"
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-xl text-[#FEF4E8]/90 active:bg-white/10 transition-colors"
        >
          <Images className="w-4 h-4 text-[#F5C17A]" aria-hidden="true" />
          <span className="text-[10px] font-semibold tracking-wide">Gallery</span>
        </a>

        <a
          href="#visit"
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-xl text-[#FEF4E8]/90 active:bg-white/10 transition-colors"
        >
          <MapPin className="w-4 h-4 text-[#F5C17A]" aria-hidden="true" />
          <span className="text-[10px] font-semibold tracking-wide">Map</span>
        </a>

        <a
          href={BABONS_CAFE_INFO.phoneHref}
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-xl bg-[#D98E32] text-[#24130A] active:scale-95 transition-transform"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span className="text-[10px] font-bold tracking-wide">Call</span>
        </a>
      </nav>
    </div>
  );
};
