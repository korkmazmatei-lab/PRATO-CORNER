const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1400, height: 900 });

  // Homepage
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: "ss_home.png", fullPage: false });

  // Homepage scroll - about section
  await page.evaluate(() => window.scrollTo(0, 900));
  await page.waitForTimeout(800);
  await page.screenshot({ path: "ss_home_about.png", fullPage: false });

  // Menu preview section
  await page.evaluate(() => window.scrollTo(0, 1900));
  await page.waitForTimeout(800);
  await page.screenshot({ path: "ss_home_menu.png", fullPage: false });

  // Menu page
  await page.goto("http://localhost:3000/menu", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: "ss_menu.png", fullPage: false });

  // Contact page
  await page.goto("http://localhost:3000/contact", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: "ss_contact.png", fullPage: false });

  await browser.close();
  console.log("done");
})();
