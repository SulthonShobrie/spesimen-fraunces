import { chromium } from 'playwright-core';

const EXE = process.env.SCROLLCRAFT_CHROME || 'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe';
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto('http://localhost:4500', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

const sec = await page.evaluate(() => {
  const el = document.querySelectorAll('[data-sc-act]')[2];
  return { top: el.getBoundingClientRect().top + scrollY, h: el.getBoundingClientRect().height };
});

for (const p of [0, 0.02, 0.1, 0.3, 0.6, 0.95]) {
  await page.evaluate((y) => scrollTo(0, y), sec.top + (sec.h - 844) * p);
  await page.waitForTimeout(600);
  const r = await page.evaluate(() => ({
    p: getComputedStyle(document.querySelectorAll('[data-sc-act]')[2]).getPropertyValue('--sc-p').trim(),
    cells: [...document.querySelectorAll('.cuts__cell')].map((c) => {
      const b = c.getBoundingClientRect();
      return { o: +getComputedStyle(c).opacity, top: Math.round(b.top), bottom: Math.round(b.bottom) };
    }),
  }));
  console.log(JSON.stringify(r));
}
await page.evaluate((y) => scrollTo(0, y), sec.top + 60);
await page.waitForTimeout(700);
await page.screenshot({ path: 'lab/cuts-390.png' });
await browser.close();
