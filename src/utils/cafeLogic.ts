import type { CafeProduct, DailySpecial, MenuCategory } from '../data/cafeData';

export function filterCafeProducts(
  items: CafeProduct[],
  category: 'All' | MenuCategory,
  searchQuery: string
): CafeProduct[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.servingNote.toLowerCase().includes(normalizedQuery) ||
      item.ingredients.some((ing) => ing.toLowerCase().includes(normalizedQuery))
    );
  });
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/**
 * Resolves Today's Special deterministically for a given date.
 * Matches weekday (Mon–Sat); on Sundays (cafe closed), returns Sunday's
 * curated Monday-preview special entry cleanly.
 */
export function getTodaysSpecial(
  specials: DailySpecial[],
  date: Date = new Date()
): DailySpecial {
  const day = date.getDay(); // 0 (Sun) - 6 (Sat)
  const matched = specials.find((entry) => entry.dayIndex === day);
  return matched ?? specials[0];
}

/**
 * Pure index wrap helper for rotating Customer Favorites reviews.
 */
export function stepReviewIndex(
  currentIndex: number,
  delta: number,
  total: number
): number {
  if (total <= 0) return 0;
  return ((currentIndex + delta) % total + total) % total;
}
