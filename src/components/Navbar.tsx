import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Clock, MapPin, Menu, Phone, X } from 'lucide-react';
import { BABONS_CAFE_INFO } from '../data/cafeData';

interface NavbarProps {
  onOpenInfoModal: () => void;
}

const NAV_LINKS = [
  { label: 'Warm Menu', href: '#warm', subtitle: 'Fluffy brioche rolls & espresso' },
  { label: 'Frosty Menu', href: '#frosty', subtitle: 'Soft serve cones & artisanal slush' },
  { label: 'About', href: '#about', subtitle: 'Our Ramnagar counter story' },
  { label: 'Find Us', href: '#visit', subtitle: 'Ronaldsay Road & live map' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenInfoModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background page scroll and listen for Escape while mobile navigation drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onEsc);
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 pt-[max(0.6rem,env(safe-area-inset-top))] pb-2.5 sm:py-3.5 px-4 sm:px-8 lg:px-12 ${
          isScrolled
            ? 'bg-[#F6F5F0]/94 backdrop-blur-md border-b border-[#784B29]/12 shadow-[0_8px_28px_rgba(66,35,14,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1360px] flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Display Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-[1.45rem] sm:text-[1.7rem] font-black tracking-[-0.02em] text-[#784B29] whitespace-nowrap shrink-0 hover:text-[#FE750C] transition-colors focus-visible:outline-2 focus-visible:outline-[#784B29] rounded py-1"
          >
            Babons Cafe
          </a>

          {/* Zone 2: Clean Single-Line Nav Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[13px] font-bold uppercase tracking-[0.12em] text-[#784B29]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#FE750C] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#FE750C] after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger (44px+ touch targets) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenInfoModal}
              className="h-11 sm:h-10 px-4 sm:px-5 rounded-full bg-[#784B29] hover:bg-[#42230E] text-[#F2E5BC] text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors active:scale-[0.97] shadow-sm focus-visible:outline-2 focus-visible:outline-[#784B29]"
            >
              Hours &amp; Info
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open mobile menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-panel"
              className="md:hidden w-11 h-11 rounded-full border border-[#784B29]/25 bg-[#F6F5F0]/95 text-[#784B29] inline-flex items-center justify-center active:scale-95 transition-transform shadow-xs"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Panel (Thumb-Ergonomic Sheet with Backdrop & Safe-Area Support) */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-[#42230E]/65 backdrop-blur-sm flex justify-end md:hidden"
          >
            <motion.aside
              id="mobile-nav-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              onClick={(e) => e.stopPropagation()}
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="w-[88vw] max-w-[380px] h-[100dvh] bg-[#784B29] text-[#F2E5BC] rounded-l-[28px] shadow-[-16px_0_48px_rgba(36,17,6,0.45)] flex flex-col overflow-y-auto px-5 pt-[max(1.1rem,env(safe-area-inset-top))] pb-[max(1.4rem,env(safe-area-inset-bottom))]"
            >
              {/* Panel Top Bar */}
              <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#F2E5BC]/18">
                <div>
                  <span className="font-display text-2xl font-black text-[#F2E5BC] leading-none block">
                    Babons <span className="italic">Cafe</span>
                  </span>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFDBC6]/85 mt-1">
                    Ramnagar, Agartala
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close mobile menu"
                  className="w-11 h-11 rounded-full bg-[#F2E5BC] text-[#784B29] inline-flex items-center justify-center active:scale-95 transition-transform shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Quick-Jump Section Links with Subtitles & Generous Touch Targets */}
              <nav aria-label="Mobile sections" className="py-5 flex flex-col gap-2">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerOpen(false)}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.05 + idx * 0.045,
                      type: 'spring',
                      stiffness: 280,
                      damping: 22,
                    }}
                    className="group flex items-center justify-between gap-3 rounded-[20px] px-4 py-3.5 min-h-[60px] bg-[#9B663A]/35 hover:bg-[#9B663A]/70 active:scale-[0.98] transition-all"
                  >
                    <div>
                      <span className="font-display text-[1.65rem] font-black text-[#F2E5BC] group-hover:text-white leading-tight block">
                        {link.label}
                      </span>
                      <span className="text-xs font-medium text-[#FFDBC6]/85 block mt-0.5">
                        {link.subtitle}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="w-5 h-5 text-[#FFDBC6] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </motion.a>
                ))}
              </nav>

              {/* Compact Hours Snapshot Card inside Mobile Panel */}
              <div className="mt-auto space-y-3.5 pt-4 border-t border-[#F2E5BC]/18">
                <div className="rounded-[20px] bg-[#42230E]/45 p-4 space-y-1.5 text-xs">
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#BED9EB]">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Opening Hours</span>
                  </p>
                  <p className="font-bold text-[#F2E5BC] tabular-nums">
                    Mon – Sat: 10:00 AM – 2:00 PM · 5:00 PM – 10:00 PM
                  </p>
                  <p className="text-[#FFDBC6]/85 font-semibold">Sunday: Closed</p>
                </div>

                {/* One-Tap Thumb Actions */}
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={BABONS_CAFE_INFO.phoneHref}
                    className="min-h-[48px] px-3 rounded-full bg-[#F2E5BC] text-[#784B29] font-extrabold text-xs uppercase tracking-[0.1em] inline-flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Call Cafe</span>
                  </a>
                  <a
                    href={BABONS_CAFE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] px-3 rounded-full border-2 border-[#F2E5BC]/55 text-[#F2E5BC] font-extrabold text-xs uppercase tracking-[0.1em] inline-flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
                  >
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
