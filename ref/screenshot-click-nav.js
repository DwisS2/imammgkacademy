const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // First load home
  console.log('Loading home...');
  await page.goto('https://rikijepang.com', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(5000);
  
  // Screenshot home full
  await page.screenshot({ path: 'ref/00-home-full.png', fullPage: true });
  console.log('Home full done');

  // Click LATIHAN UJIAN
  console.log('Clicking Latihan Ujian...');
  await page.goto('https://rikijepang.com', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(3000);
  try {
    await page.click('text=LATIHAN UJIAN');
    await page.waitForTimeout(4000);
    await page.screenshot({ path: 'ref/01-latihan-ujian-top.png', fullPage: false });
    await page.screenshot({ path: 'ref/01-latihan-ujian-full.png', fullPage: true });
    console.log('Latihan Ujian done, URL:', page.url());
  } catch(e) {
    console.log('Error Latihan Ujian:', e.message);
  }

  // Back to home, click TES LATIHAN JLPT
  console.log('Going to Tes Latihan JLPT...');
  await page.goto('https://rikijepang.com', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(3000);
  try {
    await page.click('text=TES LATIHAN JLPT');
    await page.waitForTimeout(4000);
    await page.screenshot({ path: 'ref/02-tes-latihan-jlpt-top.png', fullPage: false });
    await page.screenshot({ path: 'ref/02-tes-latihan-jlpt-full.png', fullPage: true });
    console.log('Tes Latihan JLPT done, URL:', page.url());
  } catch(e) {
    console.log('Error Tes Latihan JLPT:', e.message);
  }

  // Back to home, click KURSUS
  console.log('Going to Kursus...');
  await page.goto('https://rikijepang.com', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(3000);
  try {
    await page.click('text=KURSUS');
    await page.waitForTimeout(4000);
    await page.screenshot({ path: 'ref/03-kursus-top.png', fullPage: false });
    await page.screenshot({ path: 'ref/03-kursus-full.png', fullPage: true });
    console.log('Kursus done, URL:', page.url());
  } catch(e) {
    console.log('Error Kursus:', e.message);
  }

  // Back to home, click BLOG
  console.log('Going to Blog...');
  await page.goto('https://rikijepang.com', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(3000);
  try {
    await page.click('text=BLOG');
    await page.waitForTimeout(4000);
    await page.screenshot({ path: 'ref/05-blog-top.png', fullPage: false });
    await page.screenshot({ path: 'ref/05-blog-full.png', fullPage: true });
    console.log('Blog done, URL:', page.url());
  } catch(e) {
    console.log('Error Blog:', e.message);
  }

  await browser.close();
  console.log('All done!');
})();
