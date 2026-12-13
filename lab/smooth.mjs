import { chromium } from 'playwright-core';

const EXE = process.env.SCROLLCRAFT_CHROME || 'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe';
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto('http://localhost:4500', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);

// 1. weight interpolation: 400 -> 900 should pass through the middle
const samples = [];
await page.evaluate(() => {
  const el = document.querySelector('.hero__word');
  const input = document.getElementById('berat');
  input.value = 900;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  window.__w = [];
  const t0 = performance.now();
  const tick = () => {
    window.__w.push([Math.round(performance.now() - t0),
      getComputedStyle(el).fontVariationSettings]);
    if (performance.now() - t0 < 400) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
await page.waitForTimeout(500);
const w = await page.evaluate(() => window.__w);
console.log('weight fvs samples:', w.filter((_, i) => i % 4 === 0).map((x) => `${x[0]}ms ${x[1]}`).join(' | '));

// 2. opsz walk: jump the scroll, watch it converge rather than snap
const sec = await page.evaluate(() => {
  const el = document.querySelectorAll('[data-sc-act]')[4];
  return { top: el.getBoundingClientRect().top + scrollY, h: el.getBoundingClientRect().height };
});
await page.evaluate((y) => scrollTo(0, y), sec.top + (sec.h - 900) * 0.02);
await page.waitForTimeout(900);
const start = await page.evaluate(() => getComputedStyle(document.querySelector('.axis__stage')).getPropertyValue('--opsz'));
await page.evaluate((y) => scrollTo(0, y), sec.top + (sec.h - 900) * 0.9);
const trail = [];
for (let i = 0; i < 6; i++) {
  await page.waitForTimeout(60);
  trail.push(await page.evaluate(() => getComputedStyle(document.querySelector('.axis__stage')).getPropertyValue('--opsz').trim()));
}
await page.waitForTimeout(900);
const end = await page.evaluate(() => ({
  opsz: getComputedStyle(document.querySelector('.axis__stage')).getPropertyValue('--opsz').trim(),
  out: document.getElementById('opsz-out').textContent,
}));
console.log('opsz start:', start.trim(), 'trail:', trail.join(' '), 'end:', JSON.stringify(end));

// 3. reduced motion still lands on 144 immediately
const rm = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
await rm.goto('http://localhost:4500', { waitUntil: 'networkidle' });
await rm.waitForTimeout(400);
console.log('reduced opsz:', await rm.evaluate(() => getComputedStyle(document.querySelector('.axis__stage')).getPropertyValue('--opsz').trim()));

console.log('errors:', errors);
await browser.close();
