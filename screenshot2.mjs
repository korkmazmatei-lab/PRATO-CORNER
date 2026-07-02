import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const OUT = 'C:/Users/Laura/AppData/Local/Temp/claude/C--Users-Laura-Desktop-prato-corner/b8db54b3-1c91-4c3c-827c-e33638487324/scratchpad/shots';
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });

await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

// Scroll through the page slowly to let reveal animations fire
for (const [scroll, name] of [
  [2700, '4b-filosofia-section'],
  [6000, '5b-home-full'],
]) {
  await page.evaluate(y => window.scrollTo(0, y), scroll);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log('✓', name);
}

await page.goto('http://localhost:3000/menu', { waitUntil: 'networkidle' });
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/6-menu.png` });
console.log('✓ 6-menu');

await page.goto('http://localhost:3000/contact', { waitUntil: 'networkidle' });
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/7-contact.png` });
console.log('✓ 7-contact');

await browser.close();
