import type { CafeProduct, MenuCategory } from '../data/cafeData';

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
