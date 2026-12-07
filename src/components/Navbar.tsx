import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { MapPin, Menu, Phone, Search, X } from 'lucide-react';
import { BABONS_CAFE_INFO } from '../data/cafeData';
import { BabonsCrestLogo } from './Decorations';

interface NavbarProps {
  onTriggerSearch: () => void;
}

const LEFT_LINKS = [
  { label: 'Special', href: '#special', id: 'special' },
  { label: 'Menu', href: '#menu', id: 'menu' },
];

const RIGHT_LINKS = [
  { label: 'Favorites', href: '#favorites', id: 'favorites' },
  { label: 'Visit Us', href: '#visit', id: 'visit' },
];

const MOBILE_DRAWER_LINKS = [
  { label: "Today's Special", href: '#special', id: 'special' },
  { label: 'Menu', href: '#menu', id: 'menu' },
  { label: 'Customer Favorites', href: '#favorites', id: 'favorites' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Visit Us', href: '#visit', id: 'visit' },
];

const SECTION_IDS = ['specialties', 'special', 'menu', 'favorites', 'gallery', 'visit'];

export const Navbar: React.FC<NavbarProps> = ({ onTriggerSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('special');

  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 40);
  });

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-28% 0px -54% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const renderNavLink = (link: { label: string; href: string; id: string }) => {
    const isActive = activeSection === link.id;
    return (
      <a
        key={link.href}
        href={link.href}
        className={`relative py-1.5 text-[11px] lg:text-xs font-semibold tracking-[0.09em] uppercase transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E6A454] rounded ${
          isActive ? 'text-[#E6A454]' : 'text-[#FBF7F1]/85 hover:text-[#E6A454]'
        }`}
      >
        {link.label}
        {isActive && (
          <motion.span
            layoutId="nav-active-brew"
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#E6A454] to-transparent"
          />
        )}
      </a>
    );
  };

  return (
    <header
      className={`sticky top-0 z-40 px-3 sm:px-8 transition-all duration-300 ${
        isScrolled
          ? 'pt-[max(0.55rem,env(safe-area-inset-top))] pb-2 bg-gradient-to-b from-[#FBF7F1]/96 via-[#FBF7F1]/80 to-transparent'
          : 'pt-[max(0.75rem,env(safe-area-inset-top))] sm:pt-4 pb-1'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`mx-auto glass-espresso text-[#FBF7F1] rounded-full grid grid-cols-[1fr_auto_1fr] items-center relative transition-all duration-300 ease-out ${
          isScrolled
            ? 'max-w-[720px] h-[52px] px-2.5 sm:px-6 shadow-[0_18px_40px_rgba(14,8,4,0.44)] ring-1 ring-[#E6A454]/22'
            : 'max-w-[820px] h-[56px] px-3 sm:px-7'
        }`}
      >
        {/* Subtle brew-fill amber shimmer along inner bottom rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 bottom-0 h-[1.5px] overflow-hidden rounded-full opacity-80"
        >
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#C87A24] via-[#E6A454] to-[#C87A24]"
          />
        </div>

        {/* LEFT COLUMN: Mobile menu toggle OR Desktop symmetric left links + Search */}
        <div className="flex items-center justify-start gap-2 sm:gap-3">
          {/* Mobile Menu Button (44x44 touch target) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#FEF4E8] hover:bg-white/10 active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-[#D98E32]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Desktop Left Utility + Symmetrical Links aligned cleanly toward center */}
          <div className="hidden md:flex items-center w-full justify-between pr-5 lg:pr-7">
            <button
              type="button"
              onClick={onTriggerSearch}
              aria-label="Search Babons Cafe menu"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#F5C17A] hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#D98E32]"
            >
              <Search className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-7 lg:gap-9">
              {LEFT_LINKS.map(renderNavLink)}
            </div>
          </div>
        </div>

        {/* CENTER COLUMN: Perfectly Centered Vintage Babons Cafe Crest */}
        <div className="relative flex items-center justify-center w-[70px] sm:w-[78px] h-full">
          <motion.a
            href="#top"
            aria-label="Babons Cafe home"
            animate={{ scale: isScrolled ? 0.88 : 1 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-1/2 -translate-y-1/2 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform focus-visible:outline-2 focus-visible:outline-[#D98E32] rounded-full"
          >
            <BabonsCrestLogo className="w-[64px] h-[64px] sm:w-[74px] sm:h-[74px] drop-shadow-[0_6px_14px_rgba(18,8,3,0.45)]" />
          </motion.a>
        </div>

        {/* RIGHT COLUMN: Mobile Search + Maps OR Desktop symmetric right links + Maps */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-2">
          {/* Desktop Symmetrical Right Links + Maps Pin */}
          <div className="hidden md:flex items-center w-full justify-between pl-5 lg:pl-7">
            <div className="flex items-center gap-7 lg:gap-9">
              {RIGHT_LINKS.map(renderNavLink)}
            </div>

            <a
              href={BABONS_CAFE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Babons Cafe on Google Maps"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#D98E32] text-[#24130A] hover:bg-[#E49D43] transition-colors shadow-sm focus-visible:outline-2 focus-visible:outline-[#FEF4E8]"
            >
              <MapPin className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Right Quick Icons (40x40 crisp touch targets) */}
          <div className="flex md:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={onTriggerSearch}
              aria-label="Search Babons Cafe menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#F5C17A] hover:bg-white/10 active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-[#D98E32]"
            >
              <Search className="w-4 h-4" />
            </button>

            <a
              href={BABONS_CAFE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Babons Cafe on Google Maps"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#D98E32] text-[#24130A] hover:bg-[#E49D43] active:scale-95 transition-all focus-visible:outline-2 focus-visible:outline-[#FEF4E8]"
            >
              <MapPin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile animated frosted glass slide-down drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden mt-2.5 mx-auto max-w-[820px] rounded-2xl glass-espresso text-[#FEF4E8] p-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {MOBILE_DRAWER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold tracking-wide transition-colors flex items-center justify-between ${
                    activeSection === link.id
                      ? 'bg-[#E6A454]/18 text-[#E6A454]'
                      : 'text-[#FBF7F1] hover:bg-white/10'
                  }`}
                >
                  <span>{link.label}</span>
                  {activeSection === link.id && (
                    <span className="text-[11px] font-medium text-[#E6A454]">Current</span>
                  )}
                </a>
              ))}
            </div>

            <div className="mt-3 pt-3 border-t border-[#FBF7F1]/12 grid grid-cols-2 gap-2.5">
              <a
                href={BABONS_CAFE_INFO.phoneHref}
                className="h-11 rounded-xl bg-[#FBF7F1]/10 hover:bg-[#FBF7F1]/15 text-[#FBF7F1] text-xs font-semibold inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#E6A454]" />
                <span>Call Cafe</span>
              </a>
              <a
                href={BABONS_CAFE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 rounded-xl bg-[#E6A454] text-[#140D09] text-xs font-bold inline-flex items-center justify-center gap-2"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Directions</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
