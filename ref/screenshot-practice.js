const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  console.log('Navigating to practice-test page...');
  await page.goto('https://rikijepang.com/practice-test', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(4000);

  // Screenshot full page
  await page.screenshot({ path: 'ref/ss-practice-test-top.png', fullPage: false });
  console.log('Top screenshot saved');

  // Scroll and capture sections
  await page.evaluate(() => window.scrollTo(0, 600));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'ref/ss-practice-test-mid.png', fullPage: false });
  console.log('Mid screenshot saved');

  await page.evaluate(() => window.scrollTo(0, 1400));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'ref/ss-practice-test-bottom.png', fullPage: false });
  console.log('Bottom screenshot saved');

  // Full page
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'ref/ss-practice-test-full.png', fullPage: true });
  console.log('Full page screenshot saved');

  await browser.close();
  console.log('Done!');
})();
