import test from 'node:test';
import assert from 'node:assert/strict';
import { CAFE_PRODUCTS, DAILY_SPECIALS, PATRON_NOTES } from '../data/cafeData';
import {
  filterCafeProducts,
  formatInr,
  getTodaysSpecial,
  stepReviewIndex,
} from './cafeLogic';

test('filterCafeProducts filters Tea, Coffee, and Snacks accurately', () => {
  const teas = filterCafeProducts(CAFE_PRODUCTS, 'Tea', '');
  assert.ok(teas.length >= 3);
  assert.ok(teas.every((item) => item.category === 'Tea'));

  const coffees = filterCafeProducts(CAFE_PRODUCTS, 'Coffee', '');
  assert.ok(coffees.length >= 3);
  assert.ok(coffees.every((item) => item.category === 'Coffee'));

  const snacks = filterCafeProducts(CAFE_PRODUCTS, 'Snacks', '');
  assert.ok(snacks.length >= 4);
  assert.ok(snacks.every((item) => item.category === 'Snacks'));

  const eggPuffSearch = filterCafeProducts(CAFE_PRODUCTS, 'All', 'egg puff');
  assert.ok(eggPuffSearch.some((item) => item.id === 'flaky-bakery-egg-puff'));

  const cardamomTea = filterCafeProducts(CAFE_PRODUCTS, 'Tea', 'cardamom');
  assert.equal(cardamomTea.length, 1);
  assert.equal(cardamomTea[0].id, 'kulhad-masala-chai');

  const noCrossMatch = filterCafeProducts(CAFE_PRODUCTS, 'Coffee', 'egg puff');
  assert.equal(noCrossMatch.length, 0);
});

test('formatInr formats Indian rupee counter prices cleanly', () => {
  assert.equal(formatInr(30), '₹30');
  assert.equal(formatInr(105), '₹105');
});

test('getTodaysSpecial returns the matching weekday special linked to a valid product', () => {
  const monday = new Date('2026-12-07T10:00:00');
  const mondaySpecial = getTodaysSpecial(DAILY_SPECIALS, monday);
  assert.equal(mondaySpecial.dayIndex, 1);
  assert.equal(mondaySpecial.dayLabel, 'Monday');

  const saturday = new Date('2026-12-12T17:30:00');
  const saturdaySpecial = getTodaysSpecial(DAILY_SPECIALS, saturday);
  assert.equal(saturdaySpecial.dayIndex, 6);

  const sunday = new Date('2026-12-13T11:00:00');
  const sundaySpecial = getTodaysSpecial(DAILY_SPECIALS, sunday);
  assert.equal(sundaySpecial.dayIndex, 0);

  // Every daily special & patron note must resolve to an existing menu item
  const productIds = new Set(CAFE_PRODUCTS.map((p) => p.id));
  for (const special of DAILY_SPECIALS) {
    assert.ok(productIds.has(special.productId), `Missing product for special ${special.dayLabel}`);
  }
  for (const note of PATRON_NOTES) {
    assert.ok(productIds.has(note.favoriteProductId), `Missing product for patron ${note.name}`);
  }
});

test('stepReviewIndex wraps cleanly forward and backward across customer reviews', () => {
  assert.equal(stepReviewIndex(0, 1, 5), 1);
  assert.equal(stepReviewIndex(4, 1, 5), 0);
  assert.equal(stepReviewIndex(0, -1, 5), 4);
  assert.equal(stepReviewIndex(2, -1, 5), 1);
  assert.equal(stepReviewIndex(0, 1, 0), 0);
});
