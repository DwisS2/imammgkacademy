const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  console.log('Loading home...');
  await page.goto('https://rikijepang.com', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForTimeout(4000);

  // Get all nav links text and href
  const navItems = await page.evaluate(() => {
    const links = Array.from(document.querySelectorAll('nav a, header a'));
    return links.map(l => ({ text: l.innerText.trim(), href: l.href, class: l.className }));
  });
  console.log('Nav items:', JSON.stringify(navItems, null, 2));

  // Hover Tentang Kami
  await page.hover('text=TENTANG KAMI');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'ref/hover-tentang-kami.png' });
  console.log('Hover Tentang Kami done');

  // Hover Kursus
  await page.hover('text=KURSUS');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'ref/hover-kursus.png' });
  console.log('Hover Kursus done');

  // Hover Latihan Ujian
  await page.hover('text=LATIHAN UJIAN');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'ref/hover-latihan-ujian.png' });
  console.log('Hover Latihan Ujian done');

  // Hover Tes Latihan JLPT
  await page.hover('text=TES LATIHAN JLPT');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'ref/hover-tes-latihan-jlpt.png' });
  console.log('Hover Tes Latihan JLPT done');

  // Hover Blog
  await page.hover('text=BLOG');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'ref/hover-blog.png' });
  console.log('Hover Blog done');

  // Get all links on page to understand structure
  const allLinks = await page.evaluate(() => {
    const links = Array.from(document.querySelectorAll('a'));
    return [...new Set(links.map(l => l.href))].filter(h => h.includes('rikijepang'));
  });
  console.log('All internal links:', JSON.stringify(allLinks, null, 2));

  await browser.close();
  console.log('Done!');
})();
