import test from 'node:test';
import assert from 'node:assert/strict';
import { CAFE_PRODUCTS } from '../data/cafeData';
import { filterCafeProducts, formatInr } from './cafeLogic';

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
