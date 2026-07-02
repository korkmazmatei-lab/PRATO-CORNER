import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const OUT = 'C:/Users/Laura/AppData/Local/Temp/claude/C--Users-Laura-Desktop-prato-corner/b8db54b3-1c91-4c3c-827c-e33638487324/scratchpad/shots';
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });

const shots = [
  { url: 'http://localhost:3000',         file: '1-home-hero',      scroll: 0    },
  { url: 'http://localhost:3000',         file: '2-home-about',     scroll: 950  },
  { url: 'http://localhost:3000',         file: '3-home-menu',      scroll: 2100 },
  { url: 'http://localhost:3000',         file: '4-home-filosofia', scroll: 3400 },
  { url: 'http://localhost:3000',         file: '5-home-cta',       scroll: 5200 },
  { url: 'http://localhost:3000/menu',    file: '6-menu-page',      scroll: 0    },
  { url: 'http://localhost:3000/contact', file: '7-contact-page',   scroll: 0    },
];

let lastUrl = '';
for (const { url, file, scroll } of shots) {
  if (url !== lastUrl) {
    await page.goto(url, { waitUntil: 'networkidle' });
    lastUrl = url;
  }
  await page.evaluate(y => window.scrollTo(0, y), scroll);
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUT}/${file}.png` });
  console.log('✓', file);
}

await browser.close();
console.log('all done →', OUT);
