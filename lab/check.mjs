import { chromium } from 'playwright-core';

const EXE = process.env.SCROLLCRAFT_CHROME || 'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe';
const URL = process.argv[2] || 'http://localhost:4500';

const browser = await chromium.launch({ executablePath: EXE, headless: true });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto(URL, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

const fonts = await page.evaluate(() => ({
  fraunces: document.fonts.check('700 100px Fraunces'),
  archivo: document.fonts.check('400 16px Archivo'),
  faces: [...document.fonts].map((f) => `${f.family} ${f.status}`),
}));

// walk every act to its middle and report overflow + cuts geometry
const acts = await page.evaluate(() => [...document.querySelectorAll('[data-sc-act]')].map((el) => {
  const r = el.getBoundingClientRect();
  return { act: el.dataset.scAct, top: r.top + scrollY, height: r.height };
}));

const report = [];
for (const a of acts) {
  const y = a.top + (a.height - 844) * 0.5;
  await page.evaluate((y) => scrollTo(0, y), y);
  await page.waitForTimeout(700);
  report.push(await page.evaluate(() => ({
    docOverflow: document.documentElement.scrollWidth - innerWidth,
    bodyOverflow: document.body.scrollWidth - innerWidth,
    opsz: document.getElementById('opsz-out')?.textContent,
    berat: getComputedStyle(document.documentElement).getPropertyValue('--berat').trim(),
    cells: [...document.querySelectorAll('.cuts__cell')].map((c) => {
      const r = c.getBoundingClientRect();
      return { o: +getComputedStyle(c).opacity, top: Math.round(r.top), h: Math.round(r.height) };
    }),
    barDark: document.querySelector('.bar').classList.contains('bar--dark'),
    beban: !document.querySelector('.beban').hidden,
  })));
}

// weight slider drives the whole page
await page.evaluate(() => scrollTo(0, 0));
await page.waitForTimeout(300);
const before = await page.evaluate(() => getComputedStyle(document.querySelector('.hero__word')).fontVariationSettings);
await page.fill('#berat', '900');
await page.waitForTimeout(150);
const after = await page.evaluate(() => ({
  fvs: getComputedStyle(document.querySelector('.hero__word')).fontVariationSettings,
  headings: getComputedStyle(document.querySelector('h2')).fontVariationSettings,
  readout: document.getElementById('berat-out').textContent,
}));

console.log(JSON.stringify({ fonts, acts, report, before, after, errors }, null, 1));
await browser.close();
