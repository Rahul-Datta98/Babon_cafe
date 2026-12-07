import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { CAFE_PRODUCTS, CafeProduct, MenuCategory } from '../data/cafeData';
import { filterCafeProducts, formatInr } from '../utils/cafeLogic';
import { EditorialOrnamentDivider } from './Decorations';

interface MenuSectionProps {
  selectedCategory: 'All' | MenuCategory;
  onSelectCategory: (category: 'All' | MenuCategory) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  onSelectProduct: (product: CafeProduct) => void;
}

const CATEGORIES: ('All' | MenuCategory)[] = ['All', 'Tea', 'Coffee', 'Snacks'];

export const MenuSection: React.FC<MenuSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  searchInputRef,
  onSelectProduct,
}) => {
  const filteredItems = filterCafeProducts(CAFE_PRODUCTS, selectedCategory, searchQuery);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="scroll-mt-20 px-4 sm:px-10 lg:px-14 py-10 sm:py-14"
    >
      <motion.div
        initial={{ opacity: 0.9, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6"
      >
        <div className="space-y-1.5 sm:space-y-2">
          <p className="text-xs font-medium text-[#9E5D16]">
            Tea · Coffee · Snacks
          </p>
          <h2
            id="menu-heading"
            className="font-display text-[1.95rem] sm:text-4xl font-semibold tracking-tight text-[#1F140E]"
          >
            What&rsquo;s Served at <span className="italic font-medium text-[#9E5D16]">Babons Cafe</span>
          </h2>
          <p className="text-[13.5px] sm:text-sm text-[#5C4435] max-w-[56ch] leading-relaxed">
            Explore our everyday Assam teas, handcrafted coffees, oven-baked egg puffs, and crisp evening snacks. Full seasonal menu updates coming soon.
          </p>
        </div>

        {/* Thumb-friendly full-width 4-tab filter bar on phones + Frosted Glass Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div
            role="tablist"
            aria-label="Filter served items by category"
            className="grid grid-cols-4 sm:inline-flex items-center gap-1 p-1 rounded-xl glass-parchment"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`min-h-[38px] sm:min-h-[34px] px-2 sm:px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#1F140E] ${
                    isActive
                      ? 'bg-[#1F140E] text-[#FBF7F1] shadow-sm'
                      : 'text-[#5C4435] hover:text-[#1F140E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative">
            <label htmlFor="menu-search" className="sr-only">
              Search served items
            </label>
            <Search className="w-4 h-4 text-[#7D573A] absolute left-3.5 top-1/2 -translate-y-1/2 z-10 pointer-events-none" />
            <input
              ref={searchInputRef}
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search tea, coffee, snacks..."
              className="w-full sm:w-60 h-11 sm:h-10 pl-10 pr-9 rounded-xl glass-parchment text-sm text-[#2B170C] placeholder:text-[#9A7A62] focus:outline-none focus:border-[#D98E32]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear item search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 inline-flex items-center justify-center text-[#8C6D55] hover:text-[#2B170C]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Frosted Glass Product Showcase Grid */}
      {filteredItems.length === 0 ? (
        <div className="mt-8 sm:mt-10 rounded-2xl glass-parchment px-6 py-10 text-center">
          <p className="text-base font-semibold text-[#2B170C]">
            No counter items matched &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="mt-1 text-sm text-[#6B4E3B]">
            Try searching for Masala Chai, Cold Coffee, Egg Puff, or Bun Maska.
          </p>
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onSelectCategory('All');
            }}
            className="mt-4 h-11 px-5 rounded-xl bg-[#3B1F0E] text-[#FEF4E8] text-xs font-semibold hover:bg-[#24130A] transition-colors"
          >
            Show All Served Items
          </button>
        </div>
      ) : (
        <div className="mt-7 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0.9, y: 16, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.34,
                delay: (idx % 3) * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -5 }}
              className="group flex flex-col rounded-2xl glass-parchment overflow-hidden transition-shadow duration-200 hover:shadow-[0_18px_36px_rgba(43,23,12,0.13)]"
            >
              <div className="aspect-[16/10] sm:aspect-[4/3] w-full bg-[#F6E6D2] overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                />
                {/* Subtle glossy water sheen sweep on hover */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                />
              </div>

              <div className="flex flex-col flex-1 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#8A5D3B]">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="font-semibold shrink-0">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.servingNote}</span>
                  </div>
                  <span className="text-base font-bold text-[#2B170C] tabular-nums shrink-0">
                    {formatInr(item.price)}
                  </span>
                </div>

                <h3 className="mt-1.5 sm:mt-2 text-base font-bold text-[#2B170C] group-hover:text-[#9E601B] transition-colors">
                  {item.name}
                </h3>

                <p className="mt-1 text-[13.5px] sm:text-sm text-[#634633] leading-relaxed flex-1">
                  {item.description}
                </p>

                <div className="mt-3.5 sm:mt-4 pt-3 border-t border-[#3B1F0E]/10 flex items-center justify-between gap-3">
                  <span className="text-xs italic text-[#7D573A] truncate">
                    {item.pairingSuggestion}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    aria-label={`View tasting notes for ${item.name}`}
                    className="inline-flex items-center gap-1 py-1.5 px-2 -mr-2 text-xs font-semibold text-[#3B1F0E] hover:text-[#B6711E] active:scale-95 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D98E32] rounded-lg"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Editorial Full Menu Coming Soon Note */}
      <div className="mt-8 sm:mt-10">
        <EditorialOrnamentDivider className="mb-5 sm:mb-6" />
        <p className="text-center text-xs sm:text-sm text-[#6B4E3B] max-w-[60ch] mx-auto">
          Showing our everyday tea, coffee, and snack favorites — full seasonal menu for{' '}
          <span className="font-semibold text-[#2B170C]">Babons Cafe</span> is coming soon. Drop by Ronaldsay Road for today&rsquo;s fresh oven batch.
        </p>
      </div>
    </section>
  );
};
