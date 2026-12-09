import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_KREM_ITEMS,
  BABONS_CAFE_INFO,
  COFFEE_MENU,
  HERO_OPENING_CARDS,
  SLUSH_MENU,
  SOFT_SERVE_MENU,
  WARM_ROLLS,
} from '../data/cafeData';
import { filterKremMenu, formatInr, getItemPriceSummary } from './cafeLogic';

test('filterKremMenu filters Warm, Frosty, and search terms accurately', () => {
  assert.equal(filterKremMenu(ALL_KREM_ITEMS, 'all', '').length, ALL_KREM_ITEMS.length);

  const warm = filterKremMenu(ALL_KREM_ITEMS, 'warm', '');
  assert.equal(warm.length, WARM_ROLLS.length + COFFEE_MENU.length);
  assert.ok(warm.some((item) => item.name === 'Pistachio Bliss'));
  assert.ok(warm.some((item) => item.name === 'Affogato'));

  const frosty = filterKremMenu(ALL_KREM_ITEMS, 'frosty', '');
  assert.equal(frosty.length, SOFT_SERVE_MENU.length + SLUSH_MENU.length);
  assert.ok(frosty.some((item) => item.name === 'Twist of the Moment'));
  assert.ok(frosty.some((item) => item.name === 'Matcha Lemonade'));

  const searchLotus = filterKremMenu(ALL_KREM_ITEMS, 'all', 'lotus');
  assert.ok(searchLotus.length >= 2);
  assert.ok(searchLotus.some((item) => item.name === 'Lotus Biscuit'));
  assert.ok(searchLotus.some((item) => item.name === 'Lotus Cup'));
});

test('all Krem Kanel menu categories and Babons Cafe company info remain intact', () => {
  assert.equal(WARM_ROLLS.length, 7);
  assert.equal(COFFEE_MENU.length, 8);
  assert.equal(SOFT_SERVE_MENU.length, 9);
  assert.equal(SLUSH_MENU.length, 5);
  assert.equal(HERO_OPENING_CARDS.length, 4);

  assert.equal(BABONS_CAFE_INFO.name, 'Babons Cafe');
  assert.match(BABONS_CAFE_INFO.fullAddress, /Ramnagar, Agartala, Tripura 799002/);
  assert.equal(BABONS_CAFE_INFO.phoneDisplay, '+91 70052 65875');
  assert.equal(BABONS_CAFE_INFO.designerPortfolioUrl, 'https://brinta-deb-portfolio.onrender.com');
  assert.equal(BABONS_CAFE_INFO.giftPartnerUrl, 'https://desimuchads.in');
});

test('formatInr and getItemPriceSummary format single, add-on, and multi-size prices', () => {
  assert.equal(formatInr(190), '₹190');
  assert.equal(formatInr(30, true), '+₹30');

  const classicVanilla = SOFT_SERVE_MENU.find((i) => i.id === 'soft-vanilla')!;
  assert.equal(getItemPriceSummary(classicVanilla), '₹130 – ₹160');

  const belgianDip = SOFT_SERVE_MENU.find((i) => i.id === 'soft-belgian-dip')!;
  assert.equal(getItemPriceSummary(belgianDip), '+₹75');
});
