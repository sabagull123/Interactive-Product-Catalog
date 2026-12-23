/* Browser tests. Run: npm install && npx playwright install chromium && npm test */
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const url = pathToFileURL(join(root, 'index.html')).href;
const shots = join(root, 'tests', 'screenshots');
mkdirSync(shots, { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
let passed = 0;
let failed = 0;
async function test(name, fn, viewport = { width: 1440, height: 900 }) {
  const context = await browser.newContext({ viewport });
  // Serve Three.js from node_modules so tests do not depend on the CDN.
  await context.route('https://cdn.jsdelivr.net/npm/three@0.180.0/**', (route) => route.fulfill({
    contentType: 'text/javascript',
    headers: { 'access-control-allow-origin': '*' },
    body: readFileSync(join(root, 'node_modules/three/build', route.request().url().split('/').pop())),
  }));
  await context.route('https://fonts.**', (route) => route.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  try {
    await page.goto(url);
    await fn(page);
    assert.deepEqual(errors, [], 'no page errors');
    console.log(`PASS  ${name}`); passed++;
  } catch (error) {
    console.log(`FAIL  ${name}\n      ${error.message}`); failed++;
  }
  await context.close();
}

const names = (page) => page.locator('#product-grid h3').allTextContents();
const prices = async (page) => (await page.locator('#product-grid .price').allTextContents()).map((t) => Number(t.replace(/[^\d.]/g, '')));
const chip = (page, name) => page.getByRole('button', { name, exact: true });
const focused = (page) => page.evaluate(() => document.activeElement.id || document.activeElement.getAttribute('aria-label') || document.activeElement.textContent.trim());

await test('12 products, 3 categories, all images load', async (page) => {
  assert.equal((await names(page)).length, 12);
  assert.equal(await page.locator('#category-chips button').count(), 4);
  for (const img of await page.locator('#product-grid img').all()) {
    await img.scrollIntoViewIfNeeded();
    await img.evaluate((el) => el.decode());
  }
});

await test('live search is case-insensitive and ignores extra spaces', async (page) => {
  await page.fill('#search', '  SMART   watch ');
  assert.deepEqual(await names(page), ['Orbit Smart Watch']);
});

await test('category filter', async (page) => {
  await chip(page, 'Home').click();
  assert.equal((await names(page)).length, 4);
  assert.equal(await chip(page, 'Home').getAttribute('aria-pressed'), 'true');
});

await test('price sorting in both directions', async (page) => {
  await page.selectOption('#sort', 'price-asc');
  const up = await prices(page);
  assert.deepEqual(up, [...up].sort((a, b) => a - b));
  await page.selectOption('#sort', 'price-desc');
  assert.deepEqual(await prices(page), [...up].reverse());
});

await test('search + category + sort work together', async (page) => {
  await chip(page, 'Wearables').click();
  await page.fill('#search', 'smart');
  await page.selectOption('#sort', 'price-desc');
  assert.deepEqual(await names(page), ['Halo Smart Ring', 'Orbit Smart Watch']);
  assert.equal(await page.textContent('#result-status'), 'Showing 2 of 12 products');
});

await test('clear filters restores defaults and featured order', async (page) => {
  const original = await names(page);
  await chip(page, 'Audio').click();
  await page.fill('#search', 'mic');
  await page.selectOption('#sort', 'price-asc');
  await page.click('#clear-filters');
  assert.deepEqual(await names(page), original);
  assert.equal(await page.inputValue('#search'), '');
  assert.equal(await page.inputValue('#sort'), 'featured');
});

await test('no-results state offers a way out', async (page) => {
  await chip(page, 'Home').click();
  await page.fill('#search', 'watch');
  assert.ok(await page.isVisible('#empty-state'));
  await page.getByRole('button', { name: /Search all categories \(1 found\)/ }).click();
  assert.deepEqual(await names(page), ['Orbit Smart Watch']);
  await page.fill('#search', '<img src=x onerror=alert(1)>');
  assert.equal(await page.locator('#empty-state img').count(), 0, 'input is shown as text');
  await page.getByRole('button', { name: 'Reset everything' }).click();
  assert.equal((await names(page)).length, 12);
});

await test('keyboard: skip link, shortcuts, chips, dialog focus', async (page) => {
  await page.keyboard.press('Tab');
  assert.equal(await focused(page), 'Skip to products');
  await page.keyboard.press('/');
  assert.equal(await focused(page), 'search');
  await page.keyboard.type('lamp');
  assert.equal((await names(page)).length, 1);
  await page.keyboard.press('Escape');
  assert.equal((await names(page)).length, 12);
  await page.keyboard.press('Tab'); // sort
  assert.equal(await focused(page), 'sort');
  await page.keyboard.press('Tab'); // All
  await page.keyboard.press('Tab'); // Audio
  await page.keyboard.press('Enter');
  assert.equal((await names(page)).length, 4);
  await page.getByRole('button', { name: 'Quick view: Aurora Wave Headphones' }).focus();
  await page.keyboard.press('Enter');
  assert.ok(await page.isVisible('#quick-view'));
  await page.keyboard.press('Escape');
  assert.equal(await focused(page), 'Quick view: Aurora Wave Headphones');
});

for (const [label, width, height] of [['small-mobile', 320, 640], ['mobile', 390, 844], ['tablet', 768, 1024], ['desktop', 1440, 900]]) {
  await test(`layout ${label} (${width}px): no horizontal scroll, 3D loads`, async (page) => {
    await page.waitForSelector('#hero-canvas[data-ready]');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(overflow <= 0, `overflows by ${overflow}px`);
    await page.waitForTimeout(700);
    await page.screenshot({ path: join(shots, `${label}.png`) });
    await page.locator('#catalog').scrollIntoViewIfNeeded();
    await page.evaluate(() => document.querySelector('#catalog').scrollIntoView({ behavior: 'instant' }));
    await page.waitForTimeout(900);
    await page.screenshot({ path: join(shots, `${label}-catalog.png`) });
  }, { width, height });
}

await test('mobile menu opens, closes with Escape, returns focus', async (page) => {
  await page.click('#menu-button');
  assert.ok(await page.isVisible('#mobile-menu'));
  await page.keyboard.press('Escape');
  assert.ok(!(await page.isVisible('#mobile-menu')));
  assert.equal(await focused(page), 'menu-button');
}, { width: 390, height: 844 });

await test('3D animation can be paused', async (page) => {
  await page.click('#motion-toggle');
  assert.equal(await page.textContent('#motion-toggle'), 'Play 3D animation');
});

await browser.close();
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
