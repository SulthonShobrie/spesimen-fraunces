import { chromium } from 'playwright-core';

const EXE = process.env.SCROLLCRAFT_CHROME || 'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe';
const browser = await chromium.launch({ executablePath: EXE, headless: true });

// 1. preview image: hero at 1440x900
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto('http://localhost:4500', { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(900);
await page.screenshot({ path: 'preview.png' });

// 2. 768 tablet sweep: overflow + act screenshots
const tab = await browser.newPage({ viewport: { width: 768, height: 1024 } });
await tab.goto('http://localhost:4500', { waitUntil: 'networkidle' });
await tab.evaluate(() => document.fonts.ready);
const acts = await tab.evaluate(() => [...document.querySelectorAll('[data-sc-act]')].map((el) => {
  const r = el.getBoundingClientRect();
  return { top: r.top + scrollY, h: r.height };
}));
let bad = 0;
for (let i = 0; i < acts.length; i++) {
  await tab.evaluate((y) => scrollTo(0, y), acts[i].top + (acts[i].h - 1024) * 0.5);
  await tab.waitForTimeout(500);
  const o = await tab.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.body.scrollWidth - innerWidth]);
  if (o[0] > 0 || o[1] > 0) { bad++; console.log('overflow', i, o); }
  await tab.screenshot({ path: `lab/tablet-${i}.png` });
}
console.log('tablet overflow acts:', bad);
await browser.close();
