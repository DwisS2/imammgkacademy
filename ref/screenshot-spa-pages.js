const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // Navigate via SPA by going home first then using pushState
  const navigateTo = async (path, name) => {
    console.log(`Navigating to ${path}...`);
    await page.goto('https://rikijepang.com', { waitUntil: 'domcontentloaded', timeout: 20000 });
    await page.waitForTimeout(3000);
    await page.evaluate((p) => {
      window.history.pushState({}, '', p);
      window.__vue_router__ && window.__vue_router__.push(p);
    }, path);
    await page.waitForTimeout(3000);
    await page.screenshot({ path: `ref/${name}-top.png`, fullPage: false });
    await page.screenshot({ path: `ref/${name}-full.png`, fullPage: true });
    console.log(`Done ${name}, URL: ${page.url()}`);
  };

  // Use nuxt-link click approach: find the link and click it
  const clickNav = async (href, name) => {
    try {
      console.log(`Clicking nav to ${href}...`);
      await page.goto('https://rikijepang.com', { waitUntil: 'domcontentloaded', timeout: 20000 });
      await page.waitForTimeout(3000);
      // Click using href attribute
      await page.click(`a[href="${href}"]`);
      await page.waitForTimeout(4000);
      await page.screenshot({ path: `ref/${name}-top.png`, fullPage: false });
      await page.screenshot({ path: `ref/${name}-full.png`, fullPage: true });
      console.log(`Done ${name}, URL: ${page.url()}`);
    } catch(e) {
      console.log(`Error ${name}: ${e.message}`);
    }
  };

  await clickNav('/about', 'page-about');
  await clickNav('/courses', 'page-courses');
  await clickNav('/jlpt', 'page-jlpt');
  await clickNav('/blog', 'page-blog');
  await clickNav('/login', 'page-login');
  await clickNav('/flashcard/', 'page-flashcard');

  await browser.close();
  console.log('All done!');
})();
