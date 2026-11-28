import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateQuote,
  getAreaSqFt,
  getPerimeterFt,
  getCornerCount,
} from '../.pricing-test-build/pricing.js';

const base = {
  shape: 'rectangle', widthIn: 96, depthIn: 25.5, returnWidthIn: 24,
  legDepthIn: 18, material: 'Quartz', edge: 'standard',
  cornerFinish: 'eased', sinkCount: 1,
};

test('rectangle area and perimeter use square feet and linear feet', () => {
  assert.equal(getAreaSqFt(base), 17);
  assert.equal(getPerimeterFt(base), 20.25);
  assert.equal(getCornerCount('rectangle'), 4);
});

test('L-shaped area accounts for the return section', () => {
  const config = { ...base, shape: 'l-shape', widthIn: 96, depthIn: 60, returnWidthIn: 24, legDepthIn: 25.5 };
  assert.equal(getAreaSqFt(config), 22.75);
  assert.equal(getPerimeterFt(config), 26);
  assert.equal(getCornerCount('l-shape'), 6);
});

test('U-shaped area accounts for both returns and inner opening', () => {
  const config = { ...base, shape: 'u-shape', widthIn: 108, depthIn: 60, returnWidthIn: 24, legDepthIn: 25.5 };
  assert.equal(getAreaSqFt(config), 30.625);
  assert.equal(getPerimeterFt(config), 33.75);
  assert.equal(getCornerCount('u-shape'), 8);
});

test('quote itemizes installed base, edge upgrade, corners and sink cutout', () => {
  const quote = calculateQuote({ ...base, edge: 'bullnose', cornerFinish: 'rounded' });
  assert.equal(quote.baseCountertop, 1615);
  assert.equal(quote.edgeUpgrade, 303.75);
  assert.equal(quote.corners, 32);
  assert.equal(quote.sinks, 0);
  assert.equal(quote.total, 1950.75);
});

test('waterfall is charged per selected end, not per perimeter foot', () => {
  const one = calculateQuote({ ...base, edge: 'waterfall', waterfallEnds: 1 });
  const two = calculateQuote({ ...base, edge: 'waterfall', waterfallEnds: 2 });
  assert.equal(one.waterfall, 1250);
  assert.equal(two.waterfall, 2500);
  assert.equal(two.total - one.total, 1250);
  assert.equal(two.edgeUpgrade, 0);
});

test('first standard sink cutout is included and additional sinks are charged', () => {
  const one = calculateQuote({ ...base, sinkCount: 1 });
  const two = calculateQuote({ ...base, sinkCount: 2 });
  assert.equal(one.sinks, 0);
  assert.equal(two.sinks, 180);
});

test('zero sinks produce no cutout charge', () => {
  const quote = calculateQuote({ ...base, sinkCount: 0 });
  assert.equal(quote.sinks, 0);
});

test('material tiers and non-standard corner finish affect the estimate', () => {
  const granite = calculateQuote({ ...base, material: 'Granite', cornerFinish: 'mitered' });
  const marble = calculateQuote({ ...base, material: 'Marble', cornerFinish: 'mitered' });
  assert.equal(granite.baseCountertop, 1360);
  assert.equal(granite.corners, 72);
  assert.equal(marble.baseCountertop, 2295);
  assert.ok(marble.total > granite.total);
});
