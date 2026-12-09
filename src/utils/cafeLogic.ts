import { KremMenuItem, KremSectionKey } from '../data/cafeData';

export function filterKremMenu(
  items: KremMenuItem[],
  section: 'all' | KremSectionKey,
  query: string
): KremMenuItem[] {
  const normalized = query.trim().toLowerCase();

  return items.filter((item) => {
    const matchesSection = section === 'all' || item.section === section;
    if (!matchesSection) return false;

    if (!normalized) return true;

    const haystack = [
      item.name,
      item.subcategory,
      item.description ?? '',
      item.highlight ?? '',
      item.craftNote,
      ...item.ingredients,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export function formatInr(amount: number, isAddon = false): string {
  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

  return isAddon ? `+${formatted}` : formatted;
}

export function getItemPriceSummary(item: KremMenuItem): string {
  if (typeof item.price === 'number') {
    return formatInr(item.price, Boolean(item.isAddon));
  }
  if (item.sizes && item.sizes.length > 0) {
    const prices = item.sizes.map((s) => s.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    return min === max ? formatInr(min) : `${formatInr(min)} – ${formatInr(max)}`;
  }
  return '';
}
